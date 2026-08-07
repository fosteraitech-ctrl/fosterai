import bcrypt from "bcryptjs";
import { Op } from "sequelize";
import Trainee from "../model/TraineeIntern.js";

export const authenticate = async (identifier, password) => {
  const trainee = await Trainee.findOne({
    where: {
      [Op.or]: [{ phoneNumber: identifier }, { emailAddress: identifier }],
    },
  });

  if (!trainee) return null;
  if (!trainee.password) return null;

  const isMatch = await bcrypt.compare(password, trainee.password);
  return isMatch ? trainee : null;
};
