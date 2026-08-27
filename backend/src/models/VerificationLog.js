import { Schema,model } from './_shared.js';
const schema=new Schema({identifier:String,propertyId:{type:Schema.Types.ObjectId,ref:'Property'},shopkeeperId:{type:Schema.Types.ObjectId,ref:'User'},result:{type:String,enum:['CLEAR','LOST','STOLEN','NOT_REGISTERED','BLOCKED']},purchaseAllowed:Boolean},{timestamps:true});
export default model('VerificationLog',schema);
