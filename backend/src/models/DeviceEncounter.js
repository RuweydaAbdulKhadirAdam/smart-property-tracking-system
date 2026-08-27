import { Schema,model,imageSchema } from './_shared.js';
const schema=new Schema({propertyId:{type:Schema.Types.ObjectId,ref:'Property',required:true},shopkeeperId:{type:Schema.Types.ObjectId,ref:'User',required:true},reportId:{type:Schema.Types.ObjectId,ref:'Report'},originalReportDistrict:String,currentEncounterDistrict:String,notes:String,evidence:[imageSchema]},{timestamps:true});
export default model('DeviceEncounter',schema);
