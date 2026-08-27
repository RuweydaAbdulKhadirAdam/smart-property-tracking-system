import { Schema,model } from './_shared.js';
const schema=new Schema({_id:String,value:{type:Number,default:0}});
export default model('Counter',schema);
