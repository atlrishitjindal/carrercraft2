import multer from 'multer';
import path from 'path';

// Configure Multer to store files in memory (for easy upload to Supabase Storage later)
// or disk storage if we want to process locally first.
// Memory storage is better for serverless/cloud environments usually.
const storage = multer.memoryStorage();

export const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = /pdf|doc|docx/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (extname) { // mimetype check can be flaky with docx sometimes
            return cb(null, true);
        } else {
            cb(new Error('Only .pdf, .doc and .docx files are allowed!'));
        }
    },
});
