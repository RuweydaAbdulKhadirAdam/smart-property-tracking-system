import { Session } from '../../models/index.js';export const revokeAll=userId=>Session.updateMany({userId,revokedAt:null},{$set:{revokedAt:new Date()}});
