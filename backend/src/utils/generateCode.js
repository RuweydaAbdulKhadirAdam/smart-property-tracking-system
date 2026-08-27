import { Counter } from '../models/index.js';
export const nextCode=async(prefix)=>{const year=new Date().getUTCFullYear();const c=await Counter.findOneAndUpdate({_id:prefix+year},{$inc:{value:1}},{upsert:true,new:true});return `${prefix}-${year}-${String(c.value).padStart(6,'0')}`};
