import dns from "node:dns";
import mongoose from "mongoose";

// Configure public DNS resolvers so MongoDB Atlas SRV lookups do not fail on local ISP DNS
try {
  dns.setDefaultResultOrder?.("ipv4first");
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
} catch (dnsErr) {
  console.warn("Unable to override DNS servers; using system DNS:", dnsErr);
}

/**
 * Global cache preserves a single Mongoose connection across Next.js dev hot reloads.
 */
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalForMongoose = globalThis as typeof globalThis & {
  mongoose?: MongooseCache;
};

const cached: MongooseCache = globalForMongoose.mongoose ?? {
  conn: null,
  promise: null,
};
globalForMongoose.mongoose = cached;

async function connectToDatabase(): Promise<typeof mongoose> {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI is not configured. Please define it in .env or .env.local."
    );
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    // Re-apply DNS servers defensively before connecting in dev/HMR workers
    try {
      dns.setServers(["1.1.1.1", "8.8.8.8"]);
    } catch {
      // Fall back to existing resolver configuration
    }

    const opts: mongoose.ConnectOptions = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    };

    cached.promise = mongoose.connect(mongoUri, opts).then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err: any) {
    cached.promise = null;
    cached.conn = null;
    const code = err?.code ? ` (${err.code})` : "";
    console.error(`MongoDB connection error${code}:`, err?.message || err);
    throw err;
  }

  return cached.conn;
}

export default connectToDatabase;
