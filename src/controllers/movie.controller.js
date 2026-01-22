import Movie from "../models/Movie.js";

// GET /movies
export const getMovies = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 12);
  const skip = (page - 1) * limit;

  const [movies, total] = await Promise.all([
    Movie.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
    Movie.countDocuments()
  ]);

  res.json({
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    movies
  });
};

// GET /movies/sorted?by=rating&order=desc
export const getSortedMovies = async (req, res) => {
  const { by = "rating", order = "desc" } = req.query;

  const allowed = ["title", "rating", "releaseDate", "duration"];
  if (!allowed.includes(by)) {
    return res.status(400).json({ message: `Invalid sort field. Use: ${allowed.join(", ")}` });
  }

  const sortOrder = order === "asc" ? 1 : -1;

  const movies = await Movie.find().sort({ [by]: sortOrder });
  res.json({ movies });
};

// GET /movies/search?q=batman
export const searchMovies = async (req, res) => {
  const q = (req.query.q || "").trim();
  if (!q) return res.status(400).json({ message: "Search query missing" });

  const movies = await Movie.find({
    $or: [
      { title: { $regex: q, $options: "i" } },
      { description: { $regex: q, $options: "i" } }
    ]
  });

  res.json({ movies });
};

// POST /movies (admin)
export const addMovie = async (req, res) => {
  const movie = await Movie.create(req.body);
  res.status(201).json({ message: "Movie added", movie });
};

// PUT /movies/:id (admin)
export const updateMovie = async (req, res) => {
  const { id } = req.params;
  const movie = await Movie.findByIdAndUpdate(id, req.body, { new: true });
  if (!movie) return res.status(404).json({ message: "Movie not found" });
  res.json({ message: "Movie updated", movie });
};

// DELETE /movies/:id (admin)
export const deleteMovie = async (req, res) => {
  const { id } = req.params;
  const movie = await Movie.findByIdAndDelete(id);
  if (!movie) return res.status(404).json({ message: "Movie not found" });
  res.json({ message: "Movie deleted" });
};
