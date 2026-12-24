const errorHandler = (err, req, res, next) => {
  // Error validasi Zod = kesalahan input, bukan kesalahan server
  if (err.name === "ZodError") {
    return res.status(400).json({
      message: "Validation error",
      errors: err.issues.map((i) => ({ field: i.path.join("."), message: i.message })),
    });
  }
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({ message: err.message });
};

export default errorHandler;
