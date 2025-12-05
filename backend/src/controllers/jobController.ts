import { Request, Response } from 'express';
import { supabase } from '../config/supabase';
import { findMatchingJobs } from '../services/jobService';

export const getJobMatches = async (req: Request, res: Response) => {
    try {
        const { user } = (req as any);

        // 1. Get latest resume
        const { data: resume, error } = await supabase
            .from('resumes')
            .select('parsed_text')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

        if (error || !resume || !resume.parsed_text) {
            return res.status(404).json({ error: 'No resume found. Please upload one first.' });
        }

        // 2. Find matches
        const matches = await findMatchingJobs(resume.parsed_text);

        res.json({ matches });

    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
};
