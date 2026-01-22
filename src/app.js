import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes.js";
import movieRoutes from "./routes/movie.routes.js";
import seedRoutes from "./routes/seed.routes.js";


import { notFound, errorHandler } from "./middlewares/error.middleware.js";


const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => res.send("✅ Movie API running"));

app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/seed", seedRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
