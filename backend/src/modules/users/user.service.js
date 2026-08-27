import { User } from '../../models/index.js';export const findById=id=>User.findById(id);export const updateProfile=(user,data)=>{Object.assign(user,data);return user.save()};
