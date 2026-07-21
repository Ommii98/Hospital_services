import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import adminRouter from "./routes/adminRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import userRouter from "./routes/userRoute.js";
import errorHandler from "./middlewares/errorHandler.js";

// app config
const app = express();
const port = process.env.PORT || 4000;
connectDB();
connectCloudinary();

// Security headers middleware
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  next();
});

// Simple in-memory rate limiter
const rateLimits = {};
app.use((req, res, next) => {
  const ip = req.ip || req.headers["x-forwarded-for"] || "unknown";
  const now = Date.now();
  const timeWindow = 60 * 1000; // 1 minute
  const maxRequests = 100;

  if (!rateLimits[ip]) {
    rateLimits[ip] = [];
  }

  // Filter out requests older than the time window
  rateLimits[ip] = rateLimits[ip].filter((time) => now - time < timeWindow);

  if (rateLimits[ip].length >= maxRequests) {
    return res.status(429).json({
      success: false,
      message: "Too many requests from this IP. Please try again after a minute.",
    });
  }

  rateLimits[ip].push(now);
  next();
});

// middlewares
app.use(express.json());
app.use(cors());

// api endpoints
app.use("/api/admin", adminRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/user", userRouter);

app.get("/", (req, res) => {
  res.send("API WORKING");
});

// Centralized error handler
app.use(errorHandler);

app.listen(port, () => console.log("Server started", port));
