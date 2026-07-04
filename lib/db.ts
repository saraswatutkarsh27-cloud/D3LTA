import mongoose from "mongoose";

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Missing MONGODB_URI environment variable. Set it in your .env.local file.",
  );
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const cached: MongooseCache = globalThis.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!globalThis.mongooseCache) {
  globalThis.mongooseCache = cached;
}

/**
 * Returns a cached Mongoose connection singleton.
 *
 * In Next.js serverless functions (both dev and production), each invocation
 * can create a new connection. This cache reuses an existing connection
 * across hot-reloads in dev and across the serverless runtime in prod.
 *
 * Usage:
 *   import dbConnect from "@/lib/db";
 *   await dbConnect();
 */
export default async function dbConnect(): Promise<typeof mongoose> {
  if (cached.conn) {
    console.log("[db] Using cached Mongoose connection.");
    return cached.conn;
  }

  if (!cached.promise) {
    console.log("[db] Opening new Mongoose connection to MongoDB...");

    cached.promise = mongoose
      .connect(MONGODB_URI as string, {
        bufferCommands: false,
      })
      .then((m) => {
        console.log("[db] MongoDB connection established successfully.");
        return m;
      })
      .catch((err: unknown) => {
        console.error("[db] MongoDB connection failed:", err);
        cached.promise = null;
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn!;
}
