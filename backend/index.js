import express from "express";
import "dotenv/config";
import path from "path";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectDatabase } from "./config/connectDB.js";
import errorMiddleware from "./middleware/errors.js";
import traineeRoute from "./routes/authRoute.js";
import trainerRoutes from "./routes/trainerRoute.js";
import certificateRoutes from "./routes/certificateRoutes.js"
import taskRoute from "./routes/taskRoute.js";
import contactRoutes from "./routes/contactRoute.js";
import assignmentRoute from './routes/assignmentRoute.js'
import courseRoute from "./routes/courseRoute.js"
import courseRecordRoutes from "./routes/courseRecordRoute.js"; // <-- Import Contact Routes
import cmsRoute from "./routes/cmsRoute.js";
import siteContentRoute from "./routes/siteContentRoute.js";
import adminAuthRoute from "./routes/adminAuthRoute.js";
import { fileURLToPath } from "url";

const app = express();

// ES Module equivalent of __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Handle Uncaught exceptions
process.on("uncaughtException", (err) => {
  console.log(`ERROR: ${err}`);
  console.log("Shutting down due to uncaught exception");
  process.exit(1);
});

// Connecting to database
connectDatabase().catch((error) => {
  console.error("Database connection failed:", error);
  process.exit(1);
});

// CORS setup
app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:5173',
      'http://localhost:3001',
      'http://localhost:3002',
      'https://fosterai.netlify.app',
    ];
    const isLocalhostOrigin = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin || '');
    if (!origin || allowedOrigins.includes(origin) || isLocalhostOrigin) {
      callback(null, origin); // Return the correct origin in the header
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true, // Allow cookies or credentials
}));

// Preflight request handling (OPTIONS)
app.options('*', cors()); // Handle preflight requests

// Serve static files from the "uploads" directory
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Hello, I am back!");
});


app.use("/api", taskRoute)
app.use("/api", certificateRoutes);
app.use("/api", traineeRoute);
app.use("/api", trainerRoutes);
app.use("/api", contactRoutes);
app.use("/api", assignmentRoute);
app.use("/api", courseRoute)
app.use("/api", courseRecordRoutes); // <-- Use Course Record Routes
app.use("/api", cmsRoute);
app.use("/api", siteContentRoute);
app.use("/api", adminAuthRoute);

// Using error middleware
app.use(errorMiddleware);

const server = app.listen(process.env.PORT, () => {
  console.log(
    `Server started on PORT: ${process.env.PORT} in ${process.env.NODE_ENV} mode.`
  );
});

// Handle Unhandled Promise rejections
process.on("unhandledRejection", (err) => {
  console.log(`ERROR: ${err}`);
  console.log("Shutting down server due to Unhandled Promise Rejection");
  server.close(() => {
    process.exit(1);
  });
});
