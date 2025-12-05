import { Request, Response } from 'express';
import { supabase } from '../config/supabase';
import { parseResumeToText } from '../services/pdfService';
import { analyzeResume } from '../services/aiService';

export const uploadResume = async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const { user } = (req as any); // Attached by auth middleware
        const file = req.file;
        const fileName = `${user.id}/${Date.now()}_${file.originalname}`;

        // 1. Upload to Supabase Storage
        const { data: storageData, error: storageError } = await supabase.storage
            .from('resumes')
            .upload(fileName, file.buffer, {
                contentType: file.mimetype,
                upsert: false
            });

        if (storageError) {
            return res.status(500).json({ error: 'Storage upload failed: ' + storageError.message });
        }

        // 2. Parse Text
        let parsedText = '';
        if (file.mimetype === 'application/pdf') {
            parsedText = await parseResumeToText(file.buffer);
        } else {
            // TODO: Handle DOCX text extraction
            parsedText = 'Text extraction for DOCX not implemented yet. Placeholder text.';
        }

        // 3. AI Analysis
        const aiAnalysis = await analyzeResume(parsedText);

        // 4. Insert into DB (Updated with AI data)
        const { data: dbData, error: dbError } = await supabase
            .from('resumes')
            .insert({
                user_id: user.id,
                file_url: storageData.path,
                parsed_text: parsedText,
                ats_score: aiAnalysis.ats_score,
                improvement_suggestions: aiAnalysis.improvement_suggestions,
                skill_suggestions: aiAnalysis.missing_skills,
                // We might want to store more structured data if schema allows
            })
            .select()
            .single();

        if (dbError) {
            return res.status(500).json({ error: 'Database insert failed: ' + dbError.message });
        }

        res.status(201).json({
            message: 'Resume analyzed successfully',
            resume: dbData,
            analysis: aiAnalysis
        });

    } catch (err: any) {
        res.status(500).json({ error: err.message || 'Internal Server Error' });
    }
};
