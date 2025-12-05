import { User } from '@supabase/supabase-js';

declare global {
    namespace Express {
        interface Request {
            user?: User | any; // Supabase user or decoded JWT payload
        }
    }
}
