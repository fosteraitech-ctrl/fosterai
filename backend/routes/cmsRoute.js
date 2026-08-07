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
router.post('/cms', upload.single('image'), createCmsItem);
router.put('/cms/:id', upload.single('image'), updateCmsItem);
router.delete('/cms/:id', deleteCmsItem);

export default router;
