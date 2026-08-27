import mongoose from 'mongoose';
export const { Schema } = mongoose;
export const imageSchema = new Schema({url:String,publicId:String,type:{type:String,default:'OTHER'}},{_id:false});
export const model = (name,schema) => mongoose.models[name] || mongoose.model(name,schema);
