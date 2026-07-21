import { AppError } from "../utils/errors.js";

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;
  error.status = err.status || "error";

  console.error("Central Error Handler:", err);

  // Mongoose Cast Error (e.g., invalid ObjectId)
  if (err.name === "CastError") {
    error = new AppError(`Invalid ${err.path}: ${err.value}`, 400);
  }

  // Mongoose Duplicate Key Error
  if (err.code === 11000) {
    const value = err.errmsg ? err.errmsg.match(/(["'])(\\?.)*?\1/)[0] : "";
    error = new AppError(`Duplicate field value: ${value}. Please use another value!`, 400);
  }

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((el) => el.message);
    error = new AppError(`Invalid input data. ${errors.join(". ")}`, 400);
  }

  // JWT Errors
  if (err.name === "JsonWebTokenError") {
    error = new AppError("Invalid token. Please log in again!", 401);
  }
  if (err.name === "TokenExpiredError") {
    error = new AppError("Your token has expired! Please log in again.", 401);
  }

  res.status(error.statusCode).json({
    success: false,
    status: error.status,
    message: error.message || "An unexpected error occurred",
  });
};

export default errorHandler;
