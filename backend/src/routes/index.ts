import { Router } from 'express';
// import authRoutes from './authRoutes';
// import resumeRoutes from './resumeRoutes';

const router = Router();

// router.use('/auth', authRoutes);
// router.use('/resume', resumeRoutes);

router.get('/', (req, res) => {
    res.send('API is running');
});

export default router;
