import express from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import {
  createCmsItem,
  deleteCmsItem,
  getAllCmsItems,
  getCmsItemsByType,
  updateCmsItem,
} from '../controllers/cmsController.js';
import { requireAdminAuth } from '../middleware/adminAuth.js';

const router = express.Router();

const destination = path.join('uploads', 'cms');
if (!fs.existsSync(destination)) {
  fs.mkdirSync(destination, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, destination),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const upload = multer({ storage });

router.get('/cms', getAllCmsItems);
router.get('/cms/:type', getCmsItemsByType);
router.post('/cms', requireAdminAuth, upload.single('image'), createCmsItem);
router.put('/cms/:id', requireAdminAuth, upload.single('image'), updateCmsItem);
router.delete('/cms/:id', requireAdminAuth, deleteCmsItem);

export default router;
