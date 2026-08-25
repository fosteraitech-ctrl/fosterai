import bcrypt from "bcryptjs";
import { initializeDatabase, sequelize } from "./database.js";
import { Admin } from "../model/index.js";

const bootstrapAdmin = async () => {
  const existingCount = await Admin.count();
  if (existingCount > 0) return;

  const username = process.env.ADMIN_BOOTSTRAP_USERNAME || "admin";
  const password = process.env.ADMIN_BOOTSTRAP_PASSWORD;

  if (!password) {
    console.warn(
      "No admin account exists and ADMIN_BOOTSTRAP_PASSWORD is not set in backend/.env — skipping admin bootstrap. The admin panel login will not work until you set it and restart."
    );
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await Admin.create({ username, password: hashedPassword, name: "Admin" });
  console.log(`Admin account bootstrapped — username: "${username}". Log in and change the password from Settings.`);
};

export const connectDatabase = async () => {
  await initializeDatabase();
  // Avoid repeated ALTER operations on every boot. They can keep creating
  // duplicate indexes in MySQL and eventually hit the 64-key limit.
  await sequelize.sync();
  await bootstrapAdmin();
  console.log("MySQL database connected successfully");
};
