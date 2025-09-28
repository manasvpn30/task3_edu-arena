import express from 'express';
import {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse
} from '../controllers/courseController.js';
import { authenticateApiKey, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public routes (require API key)
router.get('/', authenticateApiKey, getCourses);
router.get('/:id', authenticateApiKey, getCourseById);

// Admin routes (require admin API key)
router.post('/', authenticateApiKey, requireAdmin, createCourse);
router.put('/:id', authenticateApiKey, requireAdmin, updateCourse);
router.delete('/:id', authenticateApiKey, requireAdmin, deleteCourse);

export default router;