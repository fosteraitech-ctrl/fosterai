import { initializeDatabase, sequelize } from "./database.js";
import "../model/index.js";

export const connectDatabase = async () => {
  await initializeDatabase();
  // Avoid repeated ALTER operations on every boot. They can keep creating
  // duplicate indexes in MySQL and eventually hit the 64-key limit.
  await sequelize.sync();
  console.log("MySQL database connected successfully");
};
