import AssignCourse from "../model/AssignCourseSchema.js";
import Course from "../model/courseSchema.js";
import CourseRecord from "../model/courseRecord.js";

const normalizeCourseContent = (syllabus = []) =>
  (Array.isArray(syllabus) ? syllabus : []).map((entry, index) => {
    if (entry && typeof entry === "object") {
      return {
        id: entry.id || `module-${index + 1}`,
        title: entry.title || `Week ${index + 1}`,
        documentUrl: entry.documentUrl || entry.url || entry.path || "",
      };
    }

    const rawValue = String(entry || "");
    const fileName = decodeURIComponent(rawValue.split("?")[0].split("/").pop() || `Week ${index + 1}`);

    return {
      id: `module-${index + 1}`,
      title: fileName.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
      documentUrl: rawValue,
    };
  });

export const getAssignedCoursesForIntern = async (req, res) => {
  try {
    const { traineeId } = req.params;

    if (!traineeId) {
      return res.status(400).json({ message: "Trainee ID is required" });
    }

    const [assignedCourses, record] = await Promise.all([
      AssignCourse.findAll({
        where: { traineeId },
        include: [{ model: Course, as: "course" }],
      }),
      CourseRecord.findOne({ where: { userId: traineeId } }),
    ]);

    if (!assignedCourses.length) {
      return res.status(404).json({ message: "No courses found for this trainee." });
    }

    const trackerMap =
      record?.completedQuizzes && typeof record.completedQuizzes === "object"
        ? record.completedQuizzes.courseTracker || {}
        : {};

    const response = {
      courses: assignedCourses.map((assignment) => {
        const contentItems = normalizeCourseContent(assignment.course?.course_syllabus || []);
        const completedItems = trackerMap[assignment.courseId]?.completedItemIds || [];

        return {
          id: assignment.course?._id || null,
          name: assignment.courseName || assignment.course?.course_name || "Unnamed Course",
          description: assignment.course?.course_description || "",
          status: assignment.courseStatus,
          process: contentItems.length
            ? Math.round((completedItems.length / contentItems.length) * 100)
            : assignment.process,
          attendance: assignment.attendance,
          growth: assignment.growth,
          dueDate: assignment.dueDate,
          enrollDate: assignment.enrollDate,
          syllabusCount: contentItems.length,
        };
      }),
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error("Error fetching assigned courses:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
