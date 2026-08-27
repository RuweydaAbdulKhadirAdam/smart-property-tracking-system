import { User } from '../../models/index.js';export const findById=id=>User.findById(id);export const updateById=(id,data)=>User.findByIdAndUpdate(id,data,{new:true});
