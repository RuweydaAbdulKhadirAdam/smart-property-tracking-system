import { Schema,model } from './_shared.js';
const schema=new Schema({userId:Schema.Types.ObjectId,refreshTokenHash:{type:String,required:true},expiresAt:{type:Date,required:true},revokedAt:Date},{timestamps:true});schema.index({expiresAt:1},{expireAfterSeconds:0});
export default model('Session',schema);
