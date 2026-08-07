import dotenv from "dotenv";
import mysql from "mysql2/promise";
import { Sequelize } from "sequelize";

dotenv.config({ path: "./config/config.env" });

const env = process.env.NODE_ENV === "PRODUCTION" ? "PRODUCTION" : "DEVELOPMENT";

const databaseConfig = {
  host: process.env.MYSQL_HOST || "127.0.0.1",
  port: Number(process.env.MYSQL_PORT || 3306),
  database:
    env === "PRODUCTION"
      ? process.env.MYSQL_DATABASE_PROD || process.env.MYSQL_DATABASE || "fosterai"
      : process.env.MYSQL_DATABASE || "fosterai",
  username:
    env === "PRODUCTION"
      ? process.env.MYSQL_USER_PROD || process.env.MYSQL_USER || "root"
      : process.env.MYSQL_USER || "root",
  password:
    env === "PRODUCTION"
      ? process.env.MYSQL_PASSWORD_PROD || process.env.MYSQL_PASSWORD || ""
      : process.env.MYSQL_PASSWORD || "",
};

export const sequelize = new Sequelize(
  databaseConfig.database,
  databaseConfig.username,
  databaseConfig.password,
  {
    host: databaseConfig.host,
    port: databaseConfig.port,
    dialect: "mysql",
    logging: false,
    define: {
      freezeTableName: true,
    },
  }
);

export const initializeDatabase = async () => {
  const connection = await mysql.createConnection({
    host: databaseConfig.host,
    port: databaseConfig.port,
    user: databaseConfig.username,
    password: databaseConfig.password,
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${databaseConfig.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
  );
  await connection.end();
  await sequelize.authenticate();
};

export default databaseConfig;
