/* eslint-disable no-console */
import mongoose from "mongoose";
import "./dotenv";

const mongodbUri = process.env.MONGODB_URI?.trim();
const MAX_RETRIES = Number(process.env.MONGODB_CONNECT_RETRIES || 10);
const RETRY_DELAY_MS = Number(process.env.MONGODB_CONNECT_RETRY_DELAY_MS || 3000);

const sleep = (ms) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, ms);
  });

function isRetryableError(message) {
  return (
    message.includes("ECONNREFUSED") ||
    message.includes("ECONNRESET") ||
    message.includes("ETIMEDOUT") ||
    message.toLowerCase().includes("failed to connect")
  );
}

async function connectWithRetry(attempt = 1) {
  try {
    await mongoose.connect(mongodbUri);
    console.log("MongoDB: connection established.");
    return mongoose;
  } catch (error) {
    const message = error?.message || String(error);
    console.error(`MongoDB: connection failed (attempt ${attempt}/${MAX_RETRIES}):`, message);

    if (attempt < MAX_RETRIES && isRetryableError(message)) {
      await sleep(RETRY_DELAY_MS);
      return connectWithRetry(attempt + 1);
    }

    console.error("MongoDB: giving up after retries.");
    throw error;
  }
}

/**
 * Connects to MongoDB via Mongoose. Retries on transient network errors.
 * Call this from server.js before `server.listen()` so the HTTP server starts only after DB is ready.
 *
 * @returns {Promise<typeof mongoose>}
 */
export async function connectDb() {
  if (!mongodbUri) {
    console.error(
      "MongoDB: missing `MONGODB_URI`. Set it in your .env file (or leave unset only if you intentionally run without a database)."
    );
    throw new Error("MONGODB_URI is not set");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  return connectWithRetry(1);
}

export function isDbConnected() {
  return mongoose.connection.readyState === 1;
}
