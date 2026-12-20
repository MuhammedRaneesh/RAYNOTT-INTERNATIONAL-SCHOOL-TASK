import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

const DB_STATES: Record<number, string> = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    database: DB_STATES[mongoose.connection.readyState] ?? "unknown",
    timestamp: new Date().toISOString(),
  });
});

export default router;
