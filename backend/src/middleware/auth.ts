import { Request, Response, NextFunction } from 'express';
import { supabase } from '../config/supabase';

export const protect = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ error: 'Unauthorized: No token provided' });
        }

        const { data: { user }, error } = await supabase.auth.getUser(token);

        if (error || !user) {
            return res.status(401).json({ error: 'Unauthorized: Invalid token' });
        }

        // Attach user to request
        (req as any).user = user;
        next();
    } catch (err) {
        res.status(500).json({ error: 'Server error during auth' });
    }
};
