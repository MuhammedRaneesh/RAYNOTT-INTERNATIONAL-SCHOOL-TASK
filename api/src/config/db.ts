import mongoose from "mongoose";
import type { Db, MongoClient } from "mongodb";

export async function connectDB(): Promise<typeof mongoose> {
  const mongoUrl = process.env.MONGO_URL;

  if (!mongoUrl) {
    throw new Error(
      "Missing MONGO_URL environment variable. Add MONGO_URL to api/.env before starting the server."
    );
  }

  try {
    const conn = await mongoose.connect(mongoUrl);
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`MongoDB connection failed: ${message}`);
    throw error;
  }
}

export function getDb(): Db {
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("Database is not initialized. Call connectDB() first.");
  }
  return db;
}

export function getMongoClient(): MongoClient {
  if (mongoose.connection.readyState === 0) {
    throw new Error("MongoClient is not initialized. Call connectDB() first.");
  }
  return mongoose.connection.getClient();
}

export async function disconnectDB(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
}
