import express from "express"
import multer from "multer"
import { getAssignment, updatedAssignment, downloadAndCreatepdf } from "../controllers/assignmentController.js"

const router = express.Router();

const storage = multer.diskStorage({
    destination: 'uploads/pdf',
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${file.originalname}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') cb(null, true);
        else cb(new Error('Only PDFs are allowed'), false);
    }
});

router.get('/assignment/:traineeId/:courseId', getAssignment)
router.post('/downloadassignment', downloadAndCreatepdf);
router.post('/completeassignment', upload.single('assign_pdf'), updatedAssignment);


export default router