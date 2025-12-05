import { Router } from 'express';
import { uploadResume } from '../controllers/resumeController';
import { protect } from '../middleware/auth';
import { upload } from '../config/multer';

const router = Router();

// POST /api/resume/upload
router.post('/upload', protect, upload.single('resume'), uploadResume);

export default router;
