import cors from 'cors';
import { env } from './env.js';
export const corsMiddleware=cors({origin:env.FRONTEND_URL.split(',').map(x=>x.trim()),credentials:true});
