import { Request, Response } from 'express';
import { supabase } from '../config/supabase';

export const register = async (req: Request, res: Response) => {
    try {
        const { email, password, full_name, role } = req.body;

        // 1. Create user in Supabase Auth
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { full_name, role: role || 'user' },
            },
        });

        if (authError) {
            return res.status(400).json({ error: authError.message });
        }

        if (!authData.user) {
            return res.status(500).json({ error: 'User creation failed' });
        }

        // 2. Insert into public.users table is handled by Supabase Trigger (usually)
        // Or we can manually insert here if trigger is not set up
        // For now, assume trigger or just return success

        res.status(201).json({ message: 'User registered successfully', user: authData.user });
    } catch (err) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            return res.status(401).json({ error: error.message });
        }

        res.json({ session: data.session, user: data.user });
    } catch (err) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
