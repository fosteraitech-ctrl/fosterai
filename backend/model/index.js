import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Admin = sequelize.define(
  "Admin",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "admins",
    timestamps: true,
  }
);

export const TraineeIntern = sequelize.define(
  "TraineeIntern",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dateOfBirth: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    gender: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    emailAddress: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    educationLevel: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    internshipMode: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    collageName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    coursesInterested: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    trainee_linkedin_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    trainee_instagram_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    photo: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    CertificateNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    StartDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    EndDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    FatherName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    InternsTechnology: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    projectName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    rollNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    courseBranch: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    semesterYear: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    iolReferenceNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    iclReferenceNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    aadharNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    companyName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "Intern",
    },
    applicationStatus: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "accepted",
    },
    mustChangePassword: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    approvedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    rejectedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    rejectedReason: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    temporaryPassword: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    temporaryPasswordIssuedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    applyDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "trainees",
    timestamps: true,
  }
);

export const Trainer = sequelize.define(
  "Trainer",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    trainer_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    trainer_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    trainer_description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    trainer_linkedin_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    trainer_instagram_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    trainer_email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    trainer_phone_number: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    trainer_expertise: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    trainer_experience: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "trainers",
    timestamps: true,
  }
);

export const Course = sequelize.define(
  "Course",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    course_ID: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      unique: true,
    },
    course_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    course_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    course_description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    course_duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    course_price: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    course_start_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    course_category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    course_status: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    course_syllabus: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
  },
  {
    tableName: "courses",
    timestamps: true,
  }
);

export const AssignCourse = sequelize.define(
  "AssignCourse",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    traineeId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    courseId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    courseName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    courseStatus: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "In Progress",
    },
    attendance: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    process: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    growth: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    enrollDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "assigned_courses",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["traineeId", "courseId"],
      },
    ],
  }
);

export const Assignment = sequelize.define(
  "Assignment",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    traineeId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    courseId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    assign_name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    assign_pdf: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "pending",
    },
    due_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    submit_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "assignments",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["traineeId", "courseId"],
      },
    ],
  }
);

export const Task = sequelize.define(
  "Task",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: "",
    },
    assignedTo: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    assignedToName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    assignedBy: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    assignedByName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "pending",
    },
    submission: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: {},
    },
  },
  {
    tableName: "tasks",
    timestamps: true,
  }
);

export const CourseRecord = sequelize.define(
  "CourseRecord",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    completedSubtopics: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    completedQuizzes: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: {},
    },
    points: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    progress: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: "course_records",
    timestamps: true,
  }
);

export const Contact = sequelize.define(
  "Contact",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "contacts",
    timestamps: true,
    updatedAt: false,
  }
);

export const CmsItem = sequelize.define(
  "CmsItem",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    subtitle: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    link: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    meta: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: {},
    },
    sortOrder: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "cms_items",
    timestamps: true,
  }
);

export const SiteContent = sequelize.define(
  "SiteContent",
  {
    key: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    data: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: {},
    },
  },
  {
    tableName: "site_content",
    timestamps: true,
  }
);

TraineeIntern.hasMany(AssignCourse, { foreignKey: "traineeId", sourceKey: "_id" });
AssignCourse.belongsTo(TraineeIntern, { foreignKey: "traineeId", targetKey: "_id", as: "trainee" });
Course.hasMany(AssignCourse, { foreignKey: "courseId", sourceKey: "_id" });
AssignCourse.belongsTo(Course, { foreignKey: "courseId", targetKey: "_id", as: "course" });

TraineeIntern.hasMany(Task, { foreignKey: "assignedTo", sourceKey: "_id" });
Trainer.hasMany(Task, { foreignKey: "assignedBy", sourceKey: "_id" });
Task.belongsTo(TraineeIntern, { foreignKey: "assignedTo", targetKey: "_id", as: "trainee" });
Task.belongsTo(Trainer, { foreignKey: "assignedBy", targetKey: "_id", as: "trainer" });

TraineeIntern.hasMany(Assignment, { foreignKey: "traineeId", sourceKey: "_id" });
Course.hasMany(Assignment, { foreignKey: "courseId", sourceKey: "_id" });
Assignment.belongsTo(TraineeIntern, { foreignKey: "traineeId", targetKey: "_id", as: "trainee" });
Assignment.belongsTo(Course, { foreignKey: "courseId", targetKey: "_id", as: "course" });

export default {
  Admin,
  TraineeIntern,
  Trainer,
  Course,
  AssignCourse,
  Assignment,
  Task,
  CourseRecord,
  Contact,
  CmsItem,
  SiteContent,
};
