// import express from "express";
// import Movie from "../models/Movie.js";

// const router = express.Router();

// router.post("/movies", async (req, res) => {
//   try {
//     await Movie.insertMany([
//       {
//         title: "Interstellar",
//         description: "Sci-fi movie",
//         rating: 8.6,
//         duration: 169,
//         releaseDate: "2014-11-07",
//         poster:
//           "https://m.media-amazon.com/images/I/71n58CCk2AL._AC_UF894,1000_QL80_.jpg",
//       },
//       {
//         title: "Inception",
//         description: "Mind bending thriller",
//         rating: 8.8,
//         duration: 148,
//         releaseDate: "2010-07-16",
//         poster: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
//       },
//       {
//         title: "The Dark Knight",
//         description: "Batman vs Joker",
//         rating: 9.0,
//         duration: 152,
//         releaseDate: "2008-07-18",
//         poster:
//           "https://m.media-amazon.com/images/I/51EbJjlLgKL._AC_UF894,1000_QL80_.jpg",
//       },
//     ]);

//     res.json({ message: "✅ Movies seeded successfully" });
//   } catch (err) {
//     res.status(500).json({ message: "Seed error", error: err.message });
//   }
// });

// export default router;










import express from "express";
import { fetchImdbTop250 } from "../services/imdb.service.js";
import { imdbQueue } from "../queue/imdb.queue.js";
import { protect } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// ✅ Admin-only seed
router.post("/imdb", protect, allowRoles("admin"), async (req, res) => {
    const movies = await fetchImdbTop250();

    for (const movie of movies) {
        await imdbQueue.add("insertMovie", movie, {
            removeOnComplete: true,
            attempts: 3,
        });
    }

    res.json({ message: "IMDb Top 250 queued successfully", count: movies.length });
});

export default router;
