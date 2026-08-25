import nodemailer from "nodemailer";
import sharp from "sharp";
import bcrypt from "bcryptjs";
import { Op } from "sequelize";
import TraineeIntern from "../model/TraineeIntern.js";
import Course from "../model/courseSchema.js";
import AssignCourse from "../model/AssignCourseSchema.js";
import CourseRecord from "../model/courseRecord.js";
import { generatePasswordCredentials } from "../utils/generatePassword.js";
import { authenticate } from "../middleware/auth.js";

const mailTransporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "fai024931@gmail.com",
    pass: "fjrp whhq zczf iouj",
  },
});

const sendRegistrationMail = (emailAddress, fullName) =>
  mailTransporter.sendMail({
    from: "fai024931@gmail.com",
    to: emailAddress,
    subject: "Internship Application Received",
    text: `Dear ${fullName},\n\nThank you for applying for the internship. Your application has been received and is currently under review.\n\nBest regards,\nThe Team`,
  });

const normalizeCourseContent = (syllabus = []) =>
  (Array.isArray(syllabus) ? syllabus : []).map((entry, index) => {
    if (entry && typeof entry === "object") {
      return {
        id: entry.id || `module-${index + 1}`,
        documentUrl: entry.documentUrl || entry.url || entry.path || "",
      };
    }

    return {
      id: `module-${index + 1}`,
      documentUrl: String(entry || ""),
    };
  });

const getTrackerMap = (record) => {
  if (!record?.completedQuizzes || typeof record.completedQuizzes !== "object") {
    return {};
  }

  return record.completedQuizzes.courseTracker || {};
};

const withProgressSummary = (assignments, records = []) => {
  const recordMap = new Map(records.map((record) => [record.userId, record]));

  return assignments.map((assignment) => {
    const record = recordMap.get(assignment.traineeId);
    const trackerEntry = getTrackerMap(record)[assignment.courseId] || {};
    const totalItems = normalizeCourseContent(assignment.course?.course_syllabus || []).length;
    const completedItems = (trackerEntry.completedItemIds || []).length;
    const progress =
      totalItems > 0
        ? Math.round((completedItems / totalItems) * 100)
        : Number(assignment.process || 0);

    return {
      ...assignment.toJSON(),
      progressSummary: {
        completedItems,
        totalItems,
        progress,
      },
    };
  });
};

const sendApprovalMail = (emailAddress, fullName, plainPassword) =>
  mailTransporter.sendMail({
    from: "fai024931@gmail.com",
    to: emailAddress,
    subject: "Internship Application Approved",
    text: `Dear ${fullName},\n\nCongratulations. Your internship application has been approved.\n\nYou can now log in using your email address and this temporary password: ${plainPassword}\n\nPlease change your password after your first login.\n\nBest regards,\nThe Team`,
  });

const sendRejectionMail = (emailAddress, fullName, rejectedReason) =>
  mailTransporter.sendMail({
    from: "fai024931@gmail.com",
    to: emailAddress,
    subject: "Internship Application Update",
    text: `Dear ${fullName},\n\nThank you for applying for the internship. At this time, we are unable to move forward with your application.${rejectedReason ? `\n\nReason: ${rejectedReason}` : ""}\n\nBest regards,\nThe Team`,
  });

const normalizeCoursesInterested = (coursesInterested) => {
  if (Array.isArray(coursesInterested)) return coursesInterested;
  if (typeof coursesInterested === "string" && coursesInterested.trim()) {
    return coursesInterested
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const sanitizeTrainee = (trainee) => {
  if (!trainee) return trainee;

  const plainTrainee = typeof trainee.get === "function" ? trainee.get({ plain: true }) : { ...trainee };
  delete plainTrainee.password;
  return plainTrainee;
};

const sanitizeTraineeList = (trainees = []) => trainees.map((trainee) => sanitizeTrainee(trainee));

const validateUploadedImage = async (file) => {
  if (!file) return;

  const metadata = await sharp(file.path).metadata();
  if (!["jpeg", "png", "jpg", "webp"].includes(metadata.format)) {
    throw new Error("Only JPG, PNG, JPEG and WEBP are allowed!");
  }

  const isValidSize =
    metadata.width >= 300 &&
    metadata.width <= 500 &&
    metadata.height >= 300 &&
    metadata.height <= 500;

  if (!isValidSize) {
    throw new Error("Image dimensions must be under 300x300 pixels");
  }
};

export const registerTrainee = async (req, res) => {
  try {
    const {
      fullName,
      emailAddress,
      phoneNumber,
      educationLevel,
      internshipMode,
      coursesInterested,
      collageName,
      courseYear,
      technologyInterested,
      InternsTechnology,
    } =
      req.body;

    if (!fullName || !emailAddress || !phoneNumber || !collageName || !(courseYear || educationLevel) || !(technologyInterested || coursesInterested)) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const role = req.path.includes("Admin") ? "Admin" : "Intern";

    const newTrainee = await TraineeIntern.create({
      fullName,
      emailAddress,
      phoneNumber,
      collageName,
      educationLevel: courseYear || educationLevel,
      internshipMode: internshipMode || "Not specified",
      InternsTechnology: InternsTechnology || technologyInterested || null,
      coursesInterested: normalizeCoursesInterested(coursesInterested || technologyInterested),
      password: null,
      role,
      applicationStatus: "pending",
      mustChangePassword: false,
    });

    const sendMail = await sendRegistrationMail(emailAddress, fullName);
    if (!sendMail) {
      return res.status(500).json({ message: "Failed to send confirmation email" });
    }

    const trainees = await TraineeIntern.findAll({ order: [["applyDate", "DESC"]] });
    res.status(201).json({
      message: "Trainee registered successfully",
      trainee: sanitizeTrainee(newTrainee),
      trainees: sanitizeTraineeList(trainees),
    });
  } catch (error) {
    console.log(error);
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({ message: "Email or phone number already exists" });
    }
    res.status(500).json({ message: "Error registering trainee", error });
  }
};

export const addTraineeByAdmin = async (req, res) => {
  try {
    const {
      fullName,
      dateOfBirth,
      gender,
      emailAddress,
      phoneNumber,
      address,
      collageName,
      projectName,
      InternsTechnology,
      FatherName,
      rollNumber,
      courseBranch,
      semesterYear,
      StartDate,
      EndDate,
      iolReferenceNumber,
      iclReferenceNumber,
      aadharNumber,
      companyName,
    } = req.body;

    if (!fullName || !dateOfBirth || !gender || !emailAddress || !phoneNumber || !address || !collageName) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    await validateUploadedImage(req.file);
    const { plainPassword, hashedPassword } = await generatePasswordCredentials();

    const trainee = await TraineeIntern.create({
      fullName,
      dateOfBirth,
      gender,
      emailAddress,
      phoneNumber,
      address,
      educationLevel: [courseBranch, semesterYear].filter(Boolean).join(' - ') || null,
      collageName,
      coursesInterested: normalizeCoursesInterested(InternsTechnology),
      photo: req.file ? req.file.path : null,
      projectName,
      StartDate,
      EndDate,
      FatherName,
      InternsTechnology,
      rollNumber,
      courseBranch,
      semesterYear,
      iolReferenceNumber,
      iclReferenceNumber,
      aadharNumber,
      companyName,
      password: hashedPassword,
      role: "Intern",
      applicationStatus: "accepted",
      mustChangePassword: true,
      approvedAt: new Date(),
      temporaryPassword: plainPassword,
      temporaryPasswordIssuedAt: new Date(),
    });

    const sendMail = await sendApprovalMail(emailAddress, fullName, plainPassword);
    if (!sendMail) {
      return res.status(500).json({ message: "Failed to send approval email" });
    }

    res.status(201).json({
      message: "Trainee added successfully",
      trainee: sanitizeTrainee(trainee),
      temporaryPassword: plainPassword,
    });
  } catch (error) {
    console.error(error);
    if (error.message.includes("Only JPG") || error.message.includes("Image dimensions")) {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: "Error adding trainee", error });
  }
};

export const getTraineeData = async (req, res) => {
  try {
    const where = {};

    if (req.query.role) {
      where.role = req.query.role;
    }

    if (req.query.applicationStatus) {
      where.applicationStatus = req.query.applicationStatus;
    } else {
      where.applicationStatus = "accepted";
    }

    const trainees = await TraineeIntern.findAll({
      where,
      order: [["applyDate", "DESC"]],
    });
    res.status(200).json({ trainees: sanitizeTraineeList(trainees) });
  } catch (error) {
    console.error("Error fetching trainee data:", error);
    res.status(500).json({ message: "Failed to fetch trainees", error });
  }
};

export const getTraineeByCertificateNum = async (req, res) => {
  try {
    const trainee = await TraineeIntern.findOne({
      where: { CertificateNumber: req.params.certificateNumber },
    });

    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    res.status(200).json({ trainee: sanitizeTrainee(trainee) });
  } catch (error) {
    console.error("Error fetching trainee by certificate number:", error);
    res.status(500).json({ message: "Failed to fetch trainee", error });
  }
};

export const getTraineeByDetails = async (req, res) => {
  try {
    const { fullName, emailAddress, phoneNumber, coursesInterested, FatherName, collageName } = req.query;

    if (!fullName || !emailAddress || !phoneNumber || !coursesInterested || !FatherName || !collageName) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const trainee = await TraineeIntern.findOne({
      where: {
        fullName,
        emailAddress,
        phoneNumber,
        collageName,
        FatherName,
      },
    });

    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    const requestedCourses = normalizeCoursesInterested(coursesInterested);
    const traineeCourses = normalizeCoursesInterested(trainee.coursesInterested);
    const hasSameCourses =
      requestedCourses.length === traineeCourses.length &&
      requestedCourses.every((course, index) => course === traineeCourses[index]);

    if (!hasSameCourses) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    res.status(200).json({ trainee: sanitizeTrainee(trainee) });
  } catch (error) {
    console.error("Error fetching trainee by details:", error);
    res.status(500).json({ message: "Failed to fetch trainee", error });
  }
};

export const updateTrainee = async (req, res) => {
  try {
    const trainee = await TraineeIntern.findByPk(req.params.id);
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    const updatedData = { ...req.body };
    if (req.file) {
      await validateUploadedImage(req.file);
      updatedData.photo = req.file.path;
    }

    if (updatedData.coursesInterested) {
      updatedData.coursesInterested = normalizeCoursesInterested(updatedData.coursesInterested);
    }

    await trainee.update(updatedData);
    res.status(200).json({ message: "Trainee updated successfully", trainee: sanitizeTrainee(trainee) });
  } catch (error) {
    console.error("Error updating trainee:", error);
    if (error.message.includes("Only JPG") || error.message.includes("Image dimensions")) {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: "Failed to update trainee", error });
  }
};

export const deleteTrainee = async (req, res) => {
  try {
    const deletedCount = await TraineeIntern.destroy({ where: { _id: req.params.id } });

    if (!deletedCount) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    res.status(200).json({ message: "Trainee deleted successfully" });
  } catch (error) {
    console.error("Error deleting trainee:", error);
    res.status(500).json({ message: "Failed to delete trainee", error });
  }
};

export const getTraineeById = async (req, res) => {
  try {
    const trainee = await TraineeIntern.findByPk(req.params.id);

    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    res.status(200).json({ trainee: sanitizeTrainee(trainee) });
  } catch (error) {
    console.error("Error fetching trainee by ID:", error);
    res.status(500).json({ message: "Error fetching trainee by ID", error });
  }
};

export const adminSideData = async (req, res) => {
  try {
    const { traineeId, CertificateNumber, StartDate, EndDate, FatherName, InternsTechnology } = req.body;
    const trainee = await TraineeIntern.findByPk(traineeId);

    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    if (req.file) {
      await validateUploadedImage(req.file);
    }

    await trainee.update({
      photo: req.file ? req.file.path : trainee.photo,
      CertificateNumber,
      StartDate,
      EndDate,
      FatherName,
      InternsTechnology,
      role: "Admin",
    });

    res.status(201).json({ message: "Intern record updated successfully", data: sanitizeTrainee(trainee) });
  } catch (error) {
    console.log(error);
    if (error.message.includes("Only JPG") || error.message.includes("Image dimensions")) {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: "Error updating intern data", error });
  }
};

export const getAdminsideData = async (req, res) => {
  try {
    const admins = await TraineeIntern.findAll({ where: { role: "Admin" } });

    if (!admins.length) {
      return res.status(404).json({ message: "No admin data found" });
    }

    res.status(200).json({ data: sanitizeTraineeList(admins) });
  } catch (error) {
    res.status(500).json({ message: "Error fetching admin data", error });
  }
};

export const login = async (req, res) => {
  try {
    const { identifier, password } = req.body;
    const trainee = await authenticate(identifier, password);

    if (!trainee) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (trainee.applicationStatus === "pending") {
      return res.status(403).json({ message: "Your application is still under review." });
    }

    if (trainee.applicationStatus === "rejected") {
      return res.status(403).json({ message: "Your application was not approved." });
    }

    res.status(200).json({ message: "Login successful", trainee: sanitizeTrainee(trainee) });
  } catch (error) {
    res.status(500).json({ message: "Error during login", error });
  }
};

export const approveInternApplication = async (req, res) => {
  try {
    const trainee = await TraineeIntern.findByPk(req.params.id);

    if (!trainee) {
      return res.status(404).json({ message: "Application not found" });
    }

    const { plainPassword, hashedPassword } = await generatePasswordCredentials();

    await trainee.update({
      applicationStatus: "accepted",
      rejectedReason: null,
      rejectedAt: null,
      approvedAt: new Date(),
      password: hashedPassword,
      mustChangePassword: true,
      role: "Intern",
      temporaryPassword: plainPassword,
      temporaryPasswordIssuedAt: new Date(),
    });

    await sendApprovalMail(trainee.emailAddress, trainee.fullName, plainPassword);

    res.status(200).json({
      message: "Application approved successfully",
      trainee: sanitizeTrainee(trainee),
      temporaryPassword: plainPassword,
    });
  } catch (error) {
    console.error("Error approving application:", error);
    res.status(500).json({ message: "Failed to approve application", error });
  }
};

export const rejectInternApplication = async (req, res) => {
  try {
    const trainee = await TraineeIntern.findByPk(req.params.id);

    if (!trainee) {
      return res.status(404).json({ message: "Application not found" });
    }

    const rejectedReason = req.body?.rejectedReason || null;

    await trainee.update({
      applicationStatus: "rejected",
      rejectedReason,
      rejectedAt: new Date(),
      approvedAt: null,
      mustChangePassword: false,
      password: null,
      temporaryPassword: null,
      temporaryPasswordIssuedAt: null,
    });

    await sendRejectionMail(trainee.emailAddress, trainee.fullName, rejectedReason);

    res.status(200).json({ message: "Application rejected successfully", trainee: sanitizeTrainee(trainee) });
  } catch (error) {
    console.error("Error rejecting application:", error);
    res.status(500).json({ message: "Failed to reject application", error });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { traineeId, currentPassword, newPassword } = req.body;

    if (!traineeId || !currentPassword || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const trainee = await TraineeIntern.findByPk(traineeId);

    if (!trainee || !trainee.password) {
      return res.status(404).json({ message: "Candidate account not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, trainee.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    const saltRound = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, saltRound);

    await trainee.update({
      password: hashedPassword,
      mustChangePassword: false,
      temporaryPassword: null,
      temporaryPasswordIssuedAt: null,
    });

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({ message: "Failed to update password", error });
  }
};

export const assignCourseToTrainee = async (req, res) => {
  try {
    const { traineeId, courseId } = req.body;

    if (!traineeId || !courseId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const trainee = await TraineeIntern.findByPk(traineeId);
    if (!trainee) {
      return res.status(404).json({ message: "Trainee not found" });
    }

    const course = await Course.findByPk(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const existingAssignment = await AssignCourse.findOne({ where: { traineeId, courseId } });
    if (existingAssignment) {
      return res.status(409).json({ message: "This course is already assigned to the trainee" });
    }

    const assignment = await AssignCourse.create({
      traineeId: trainee._id,
      courseId: course._id,
      courseName: course.course_name,
      courseStatus: "Assigned",
      dueDate: course.dueDate || null,
    });

    res.status(201).json({ message: "Assignment created successfully", assignment });
  } catch (error) {
    console.error("Error creating assignment:", error);
    res.status(500).json({ message: "Failed to create assignment", error });
  }
};

export const deleteAssignedCourse = async (req, res) => {
  try {
    const deletedCount = await AssignCourse.destroy({ where: { _id: req.params.id } });

    if (!deletedCount) {
      return res.status(404).json({ message: "Assigned course not found" });
    }

    res.status(200).json({ message: "Assigned course deleted successfully" });
  } catch (error) {
    console.error("Error deleting assigned course:", error);
    res.status(500).json({ message: "Failed to delete assigned course", error });
  }
};

export const getAssignedCoursesToTrainee = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: "Trainee ID is required" });
    }

    const assignments = await AssignCourse.findAll({
      where: { traineeId: req.params.id },
      include: [
        { model: TraineeIntern, as: "trainee" },
        { model: Course, as: "course" },
      ],
      order: [["createdAt", "DESC"]],
    });

    if (!assignments.length) {
      return res.status(404).json({ message: "No assignments found for this trainee" });
    }

    const records = await CourseRecord.findAll({ where: { userId: req.params.id } });
    res.status(200).json({ assignments: withProgressSummary(assignments, records) });
  } catch (error) {
    console.error("Error fetching assigned courses:", error);
    res.status(500).json({ message: "Failed to fetch assigned courses", error });
  }
};

export const getAllAssignedCourses = async (req, res) => {
  try {
    const assignments = await AssignCourse.findAll({
      include: [
        { model: TraineeIntern, as: "trainee" },
        { model: Course, as: "course" },
      ],
      order: [["createdAt", "DESC"]],
    });

    if (!assignments.length) {
      return res.status(404).json({ message: "No assignments found" });
    }

    const traineeIds = [...new Set(assignments.map((assignment) => assignment.traineeId))];
    const records = traineeIds.length
      ? await CourseRecord.findAll({ where: { userId: { [Op.in]: traineeIds } } })
      : [];

    res.status(200).json({ assignments: withProgressSummary(assignments, records) });
  } catch (error) {
    console.error("Error fetching all assigned courses:", error);
    res.status(500).json({ message: "Failed to fetch all assigned courses", error });
  }
};
