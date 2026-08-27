import { Notification } from '../../models/index.js';
export const notify=(recipientId,type,title,message,metadata)=>Notification.create({recipientId,type,title,message,metadata});
