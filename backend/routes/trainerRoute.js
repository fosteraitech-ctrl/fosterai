import express from "express";
import multer from "multer";
import { addTrainer, deleteTrainer, getTrainers, getTrainerById, updateTrainer } from "../controllers/trainerController.js";
import { requireAdminAuth } from "../middleware/adminAuth.js";
const router = express.Router();

// Multer setup for file upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/trainerimages');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({ storage:storage });


// Trainer Routes
router.get("/trainers", getTrainers);

// Handle file upload and any potential errors
router.post("/trainer", requireAdminAuth, upload.single('trainer_image'), addTrainer);

// Update a trainer by ID (if needed in the future)
router.put('/trainer/:id', requireAdminAuth, upload.single('trainer_image'), updateTrainer);

// Delete a trainer by ID
router.delete('/trainer/:id', requireAdminAuth, deleteTrainer);
// Single trainer by ID
router.get('/trainer/:id', getTrainerById);


export default router;
