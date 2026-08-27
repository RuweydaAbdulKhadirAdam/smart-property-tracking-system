import { Schema,model } from './_shared.js';
const schema=new Schema({propertyId:Schema.Types.ObjectId,fromOwnerId:Schema.Types.ObjectId,toOwnerId:Schema.Types.ObjectId,transactionId:Schema.Types.ObjectId,transferredAt:{type:Date,default:Date.now}});
export default model('OwnershipHistory',schema);
