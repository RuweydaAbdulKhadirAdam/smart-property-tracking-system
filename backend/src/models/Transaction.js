import { Schema,model } from './_shared.js';
const schema=new Schema({propertyId:{type:Schema.Types.ObjectId,ref:'Property',required:true},sellerId:{type:Schema.Types.ObjectId,ref:'User',required:true},buyerId:{type:Schema.Types.ObjectId,ref:'User',required:true},status:{type:String,enum:['PENDING','AWAITING_SELLER_CONFIRMATION','APPROVED','COMPLETED','CANCELLED','REJECTED','BLOCKED'],default:'PENDING'},price:Number,sellerConfirmedAt:Date,buyerConfirmedAt:Date,completedAt:Date},{timestamps:true});
export default model('Transaction',schema);
