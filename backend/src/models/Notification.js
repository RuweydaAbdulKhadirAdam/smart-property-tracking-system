import { Schema,model } from './_shared.js';
const schema=new Schema({recipientId:{type:Schema.Types.ObjectId,ref:'User',index:true},type:String,title:String,message:String,readAt:Date,metadata:Schema.Types.Mixed},{timestamps:true});
export default model('Notification',schema);
