import express from 'express';

const router = express.Router();

import {
  getProgress,
  createOrUpdateProgress,
  getCourseTracker,
  toggleCourseTrackerItem,
} from '../controllers/courseRecordController.js';

router.get('/course-record/:userId', getProgress);
router.post('/course-record/:userId', createOrUpdateProgress);
router.get('/course-tracker/:userId', getCourseTracker);
router.post('/course-tracker/:userId/:courseId/:itemId', toggleCourseTrackerItem);

export default router;
