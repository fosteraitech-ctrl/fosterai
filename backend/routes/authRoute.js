import express from 'express';
import multer from 'multer';

const router = express.Router();

import {
  adminSideData,
  getAdminsideData,
  getTraineeById,
  getTraineeData,
  login,
  registerTrainee,
  approveInternApplication,
  rejectInternApplication,
  changePassword,
  updateTrainee,
  deleteTrainee,
  addTraineeByAdmin,
  getTraineeByCertificateNum,
  getTraineeByDetails,
  assignCourseToTrainee,
  getAssignedCoursesToTrainee,
  getAllAssignedCourses,
  deleteAssignedCourse,
} from '../controllers/traineeController.js';

import { getAssignedCoursesForIntern } from '../controllers/studentDashboardController.js';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/images');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({ storage: storage });

// Routes

// Trainee Registration
router.post('/register', registerTrainee);

// Trainee Login
router.post('/login', login);
router.post('/trainee/change-password', changePassword);

// Get All Trainees
router.get('/trainee', getTraineeData);

// Get Trainee by ID
router.get('/trainee/:id', getTraineeById);

// Admin-specific routes
// Admin adds a new trainee
router.post('/admin/add', upload.single('photo'), addTraineeByAdmin);

// Create or update intern data (Admin side)
router.post('/admin/intern', upload.single('photo'), adminSideData);

// Update a trainee's profile (Admin side)
router.put('/trainee/:id', upload.single('photo'), updateTrainee);

// Delete a trainee by ID
router.delete('/trainee/:id', deleteTrainee);
router.post('/applications/:id/approve', approveInternApplication);
router.post('/applications/:id/reject', rejectInternApplication);
// Get all admin data
router.get('/admin', getAdminsideData);

// Uncomment if you want to implement editing trainee by admin
router.get('/admin/trainee/:certificateNumber', getTraineeByCertificateNum);
router.get('/admin/trainee', getTraineeByDetails);

// Assign a course to a trainee (Admin side)
router.post('/admin/course', assignCourseToTrainee);
// Get assigned courses for a specific trainee
router.get('/admin/course/:id', getAssignedCoursesToTrainee);
// Get all assigned courses for admin
router.get('/admin/course', getAllAssignedCourses);
// Delete an assigned course
router.delete('/admin/course/:id', deleteAssignedCourse);


// Get all assigned courses by intern
router.get('/intern/assigned-courses/:traineeId', getAssignedCoursesForIntern);


export default router;
