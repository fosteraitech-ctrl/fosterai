import AssignCourse from "../model/AssignCourseSchema.js";
import Course from "../model/courseSchema.js";
import CourseRecord from "../model/courseRecord.js";

const getFileName = (value = "") => {
  const safeValue = String(value).split("?")[0];
  const rawName = safeValue.split("/").pop() || "Document";
  return decodeURIComponent(rawName).replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
};

const normalizeCourseContent = (syllabus = []) => {
  return (Array.isArray(syllabus) ? syllabus : []).map((entry, index) => {
    if (entry && typeof entry === "object") {
      const documentUrl = entry.documentUrl || entry.url || entry.path || "";
      return {
        id: entry.id || `module-${index + 1}`,
        title: entry.title || `Week ${index + 1}`,
        weekLabel: entry.weekLabel || `Week ${index + 1}`,
        documentUrl,
        type: entry.type || "document",
      };
    }

    const documentUrl = String(entry || "");
    return {
      id: `module-${index + 1}`,
      title: getFileName(documentUrl) || `Week ${index + 1}`,
      weekLabel: `Week ${index + 1}`,
      documentUrl,
      type: "document",
    };
  });
};

const getTrackerMap = (record) => {
  if (!record?.completedQuizzes || typeof record.completedQuizzes !== "object") {
    return {};
  }

  return record.completedQuizzes.courseTracker || {};
};

const saveTrackerMap = async (record, trackerMap) => {
  const completedSubtopics = Object.entries(trackerMap).flatMap(([courseId, value]) =>
    (value.completedItemIds || []).map((itemId) => `${courseId}:${itemId}`)
  );

  const courseProgressValues = Object.values(trackerMap).map((value) => Number(value.progress || 0));
  const overallProgress = courseProgressValues.length
    ? Math.round(courseProgressValues.reduce((sum, value) => sum + value, 0) / courseProgressValues.length)
    : 0;

  await record.update({
    completedSubtopics,
    completedQuizzes: {
      ...(record.completedQuizzes || {}),
      courseTracker: trackerMap,
    },
    points: completedSubtopics.length,
    progress: overallProgress,
  });
};

const syncAssignedCourseProgress = async (userId, courseId, trackerEntry) => {
  const assignment = await AssignCourse.findOne({ where: { traineeId: userId, courseId } });
  if (!assignment) {
    return;
  }

  const nextProgress = Number(trackerEntry?.progress || 0);
  let nextStatus = "In Progress";

  if (nextProgress >= 100) {
    nextStatus = "Completed";
  } else if (nextProgress <= 0) {
    nextStatus = "Assigned";
  }

  await assignment.update({
    process: nextProgress,
    growth: nextProgress,
    courseStatus: nextStatus,
  });
};

const getOrCreateRecord = async (userId) => {
  const [record] = await CourseRecord.findOrCreate({
    where: { userId },
    defaults: {
      userId,
      completedSubtopics: [],
      completedQuizzes: { courseTracker: {} },
      points: 0,
      progress: 0,
    },
  });

  return record;
};

export const getProgress = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const record = await CourseRecord.findOne({ where: { userId } });
    if (!record) {
      return res.status(200).json({});
    }

    return res.json(record);
  } catch (error) {
    console.error("Error fetching progress:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const createOrUpdateProgress = async (req, res) => {
  const { userId } = req.params;
  if (!userId) {
    return res.status(400).json({ error: "User ID is required" });
  }

  const {
    completedSubtopics = [],
    completedQuizzes = {},
    points = 0,
    progress = 0,
  } = req.body;

  try {
    const [record, created] = await CourseRecord.findOrCreate({
      where: { userId },
      defaults: {
        userId,
        completedSubtopics,
        completedQuizzes,
        points,
        progress,
      },
    });

    if (created) {
      return res.json({ message: "Progress created" });
    }

    const mergedSubtopics = Array.from(
      new Set([...(record.completedSubtopics || []), ...completedSubtopics])
    );
    const mergedQuizzes = {
      ...(record.completedQuizzes || {}),
      ...completedQuizzes,
    };

    await record.update({
      completedSubtopics: mergedSubtopics,
      completedQuizzes: mergedQuizzes,
      points: Math.max(points, record.points || 0),
      progress: Math.max(progress, record.progress || 0),
    });

    return res.json({ message: "Progress updated" });
  } catch (error) {
    console.error("Error saving progress:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const getCourseTracker = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const [assignments, record] = await Promise.all([
      AssignCourse.findAll({
        where: { traineeId: userId },
        include: [{ model: Course, as: "course" }],
        order: [["createdAt", "DESC"]],
      }),
      CourseRecord.findOne({ where: { userId } }),
    ]);

    const trackerMap = getTrackerMap(record);

    const courses = assignments.map((assignment) => {
      const contentItems = normalizeCourseContent(assignment.course?.course_syllabus || []);
      const trackerEntry = trackerMap[assignment.courseId] || {};
      const completedItemIds = trackerEntry.completedItemIds || [];
      const progress =
        contentItems.length > 0
          ? Math.round((completedItemIds.length / contentItems.length) * 100)
          : Number(assignment.process || 0);

      return {
        assignmentId: assignment._id,
        courseId: assignment.courseId,
        courseName: assignment.courseName || assignment.course?.course_name || "Untitled course",
        courseDescription: assignment.course?.course_description || "",
        courseDuration: assignment.course?.course_duration || null,
        courseStatus: assignment.courseStatus,
        dueDate: assignment.dueDate,
        enrollDate: assignment.enrollDate,
        progress,
        completedItems: completedItemIds.length,
        totalItems: contentItems.length,
        contentItems: contentItems.map((item) => ({
          ...item,
          completed: completedItemIds.includes(item.id),
        })),
      };
    });

    return res.status(200).json({
      userId,
      overallProgress: record?.progress || 0,
      totalCompletedItems: record?.points || 0,
      courses,
    });
  } catch (error) {
    console.error("Error fetching course tracker:", error);
    return res.status(500).json({ error: "Failed to fetch course tracker" });
  }
};

export const toggleCourseTrackerItem = async (req, res) => {
  try {
    const { userId, courseId, itemId } = req.params;
    const { completed } = req.body;

    if (!userId || !courseId || !itemId) {
      return res.status(400).json({ error: "User, course and item are required" });
    }

    const assignment = await AssignCourse.findOne({
      where: { traineeId: userId, courseId },
      include: [{ model: Course, as: "course" }],
    });

    if (!assignment) {
      return res.status(404).json({ error: "Assigned course not found" });
    }

    const contentItems = normalizeCourseContent(assignment.course?.course_syllabus || []);
    const itemExists = contentItems.some((item) => item.id === itemId);
    if (!itemExists) {
      return res.status(404).json({ error: "Course content item not found" });
    }

    const record = await getOrCreateRecord(userId);
    const trackerMap = getTrackerMap(record);
    const trackerEntry = trackerMap[courseId] || {
      completedItemIds: [],
      progress: 0,
      lastUpdatedAt: null,
    };

    const completedSet = new Set(trackerEntry.completedItemIds || []);
    if (completed === false) {
      completedSet.delete(itemId);
    } else {
      completedSet.add(itemId);
    }

    const completedItemIds = Array.from(completedSet);
    const progress = contentItems.length
      ? Math.round((completedItemIds.length / contentItems.length) * 100)
      : 0;

    trackerMap[courseId] = {
      ...trackerEntry,
      completedItemIds,
      progress,
      totalItems: contentItems.length,
      lastUpdatedAt: new Date().toISOString(),
    };

    await saveTrackerMap(record, trackerMap);
    await syncAssignedCourseProgress(userId, courseId, trackerMap[courseId]);

    return res.status(200).json({
      message: "Course progress updated",
      tracker: trackerMap[courseId],
    });
  } catch (error) {
    console.error("Error toggling course tracker item:", error);
    return res.status(500).json({ error: "Failed to update course tracker item" });
  }
};
