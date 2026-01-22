import "dotenv/config";
import { Worker } from "bullmq";
import IORedis from "ioredis";
import Movie from "../models/Movie.js";
import { connectDB } from "../config/db.js";

const connection = new IORedis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  maxRetriesPerRequest: null, // ✅ IMPORTANT
});

await connectDB(process.env.MONGO_URI);

new Worker(
  "imdbTop250Queue",
  async (job) => {
    console.log("📩 JOB RECEIVED:", job.data.title, job.data.imdbId);

    await new Promise((r) => setTimeout(r, 1000));

    const movieData = job.data;

    await Movie.updateOne(
      { imdbId: movieData.imdbId },
      { $setOnInsert: movieData },
      { upsert: true }
    );

    console.log("✅ INSERTED:", movieData.title);

    return true;
  },
  { connection }
);


console.log("✅ IMDb queue worker running...");
