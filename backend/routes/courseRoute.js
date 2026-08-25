import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { addCourse, getCourses, deleteCourse, updateCourse, getCourseById } from "../controllers/courseController.js";
import { requireAdminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

/**
 * Multer dynamic storage: different destination for images vs PDFs
 */
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const courseName = req.body.course_name?.trim().replace(/\s+/g, "_") || "default";

        let baseDir;
        if (file.fieldname === "course_image") {
            baseDir = path.join("uploads", "courseimages", courseName);
        } else {
            // pdfs + course_syllabus
            baseDir = path.join("uploads", "syllabus", courseName);
        }

        if (!fs.existsSync(baseDir)) {
            fs.mkdirSync(baseDir, { recursive: true });
        }

        req.courseFolder = courseName; // make available for controller
        cb(null, baseDir);
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname); // keep original file names
    },
});

const upload = multer({ storage });

/**
 * Routes
 */

// Get all courses
router.get("/courses", getCourses);
// In your routes file
router.get('/courses/:id', getCourseById);

// Add course (image → courseimages/, pdfs → syllabus/)
router.post(
    "/add-course",
    requireAdminAuth,
    (req, res, next) => {
        upload.fields([
            { name: "course_image", maxCount: 1 },
            { name: "pdfs", maxCount: 20 },
            { name: "course_syllabus", maxCount: 20 },
        ])(req, res, (err) => {
            if (err instanceof multer.MulterError) {
                return res.status(400).json({ error: err.message });
            } else if (err) {
                return res.status(500).json({ error: "File upload failed" });
            }
            next(); // continue to controller
        });
    },
    addCourse
);

// Delete course by ID
router.delete("/course/:id", requireAdminAuth, deleteCourse);

// (Optional) Update course later
router.put(
    "/course/:id",
    requireAdminAuth,
    (req, res, next) => {
        upload.fields([
            { name: "course_image", maxCount: 1 },
            { name: "pdfs", maxCount: 20 },
            { name: "course_syllabus", maxCount: 20 },
        ])(req, res, (err) => {
            if (err instanceof multer.MulterError) {
                return res.status(400).json({ error: err.message });
            } else if (err) {
                return res.status(500).json({ error: "File upload failed" });
            }
            next();
        });
    },
    updateCourse
);

export default router;
