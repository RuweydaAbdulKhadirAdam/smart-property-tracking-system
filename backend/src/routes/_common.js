import { z } from 'zod';
export const id=z.object({id:z.string().regex(/^[a-f\d]{24}$/i)});export const check=z.object({identifier:z.string().min(3).max(80)});export const auth=z.object({fullName:z.string().min(2).max(120),email:z.string().email().optional(),phone:z.string().min(7).max(30).optional(),password:z.string().min(8).max(128)});
