import express from 'express';
import { createTask, getTasksByTrainee, updateTaskStatus, deleteTask } from '../controllers/taskController.js';

const router = express.Router();

router.post('/tasks', createTask);

router.get('/tasks/trainee', getTasksByTrainee);

router.patch('/tasks/:id', updateTaskStatus);

router.delete('/tasks/:id', deleteTask);

export default router;
