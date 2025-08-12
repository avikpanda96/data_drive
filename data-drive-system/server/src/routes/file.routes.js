import express from 'express';
import multer from 'multer';
import path from 'path';
import * as fileCtrl from '../controllers/file.controller.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router();
const uploadDir = process.env.UPLOAD_DIR || 'uploads';
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g,'_'))
});
const upload = multer({ storage });

router.use(auth);

router.post('/upload', upload.single('file'), fileCtrl.uploadFile);
router.get('/', fileCtrl.listFiles);
router.get('/download/:id', fileCtrl.downloadFile);
router.delete('/:id', fileCtrl.deleteFile);

export default router;
