import { Queue } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  maxRetriesPerRequest: null,  // ✅ IMPORTANT
});

export const imdbQueue = new Queue("imdbTop250Queue", { connection });
//console.log("✅ IMDb queue initialized...");