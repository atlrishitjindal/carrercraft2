import { Router } from 'express';
import { getJobMatches } from '../controllers/jobController';
import { protect } from '../middleware/auth';

const router = Router();

router.get('/matches', protect, getJobMatches);

export default router;
