import 'dotenv/config';
import { z } from 'zod';
const schema=z.object({NODE_ENV:z.enum(['development','test','production']).default('development'),PORT:z.coerce.number().default(5000),MONGODB_URI:z.string().default('mongodb://127.0.0.1:27017/property_registry'),FRONTEND_URL:z.string().default('http://localhost:5173'),JWT_ACCESS_SECRET:z.string().min(16).default('development-access-secret-change-me'),JWT_ACCESS_EXPIRES_IN:z.string().default('15m'),JWT_REFRESH_SECRET:z.string().min(16).default('development-refresh-secret-change-me'),JWT_REFRESH_EXPIRES_IN:z.string().default('7d'),UPLOAD_PROVIDER:z.string().default('local'),UPLOAD_DIR:z.string().default('uploads')});
export const env=schema.parse(process.env);
if(env.NODE_ENV==='production' && (env.JWT_ACCESS_SECRET.includes('change-me')||env.JWT_REFRESH_SECRET.includes('change-me'))) throw new Error('Production JWT secrets must be configured');
