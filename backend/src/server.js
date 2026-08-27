import { app } from './app.js';import { connectDatabase } from './config/database.js';import { env } from './config/env.js';import { logger } from './config/logger.js';
if(process.env.NODE_ENV!=='test'){connectDatabase().then(()=>{app.listen(env.PORT,()=>logger.info(`Database connected successfully on port ${env.PORT}`))}).catch(e=>{logger.error(e,'Database startup failed');process.exit(1)})};
