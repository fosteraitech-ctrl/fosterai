import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const StudentData = sequelize.define(
  "StudentData",
  {
    _id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    studentId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    studentName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "student_data",
    timestamps: true,
  }
);

export default StudentData;
