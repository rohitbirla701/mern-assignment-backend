import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    rating: { type: Number, default: 0 },
    releaseDate: { type: Date },
    duration: { type: Number }, // minutes
    poster: { type: String, default: "" },
    imdbId: { type: String, unique: true, sparse: true } // from IMDb
  },
  { timestamps: true }
);

movieSchema.index({ title: "text", description: "text" });

export default mongoose.model("Movie", movieSchema);
