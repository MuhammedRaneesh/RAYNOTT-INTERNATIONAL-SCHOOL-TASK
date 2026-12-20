import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDatabase(): Promise<void> {
  mongoose.set("strictQuery", true);
  await mongoose.connect(env.mongoUrl);
  console.info("MongoDB connected successfully.");
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}
