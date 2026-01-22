export const notFound = (req, res, next) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

export const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err);
  res.status(500).json({
    message: "Internal Server Error",
    error: err.message,
  });
};
