import { Schema,model } from './_shared.js';
const schema=new Schema({actorId:Schema.Types.ObjectId,action:String,entityType:String,entityId:Schema.Types.ObjectId,metadata:Schema.Types.Mixed,requestId:String},{timestamps:true});
export default model('AuditLog',schema);
