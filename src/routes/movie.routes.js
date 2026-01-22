import express from "express";
import {
  addMovie,
  deleteMovie,
  getMovies,
  getSortedMovies,
  searchMovies,
  updateMovie,
} from "../controllers/movie.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";

const router = express.Router();


// PUBLIC
router.get("/", getMovies);
router.get("/sorted", getSortedMovies);
router.get("/search", searchMovies);

// ADMIN ONLY
router.post("/", protect, allowRoles("admin"), addMovie);
router.put("/:id", protect, allowRoles("admin"), updateMovie);
router.delete("/:id", protect, allowRoles("admin"), deleteMovie);

export default router;
