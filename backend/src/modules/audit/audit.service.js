import { AuditLog } from '../../models/index.js';
export const audit=(actorId,action,entityType,entityId,metadata,requestId)=>AuditLog.create({actorId,action,entityType,entityId,metadata,requestId});
