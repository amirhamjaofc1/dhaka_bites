import express, { type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

// Load environment variables from .env file into process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

// 1. Security Headers: Helmet sets safe HTTP headers (prevents XSS, clickjacking, MIME sniffing)
app.use(helmet());

// 2. CORS Configuration: Allows our Next.js frontend to communicate with Express
// `credentials: true` is required so the browser can send/receive HttpOnly auth cookies
app.use(
  cors({
    origin: [CLIENT_URL],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 3. Body Parser: Parses incoming JSON payloads (1mb limit prevents oversized payload attacks)
app.use(express.json({ limit: "1mb" }));

// 4. Health Check Endpoint: Verifies the Express backend server is running properly
app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    project: "Dhaka Bites API",
    moduleSystem: "ES6 Modules",
    timestamp: new Date().toISOString(),
  });
});

// 5. Global Error Handler: Catches unhandled errors without exposing stack traces to clients
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[Server Error]:", err.message);
  res.status(500).json({
    error: "An unexpected internal server error occurred.",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Dhaka Bites Express Server running at http://localhost:${PORT}`);
});