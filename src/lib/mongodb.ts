import dns from "node:dns";
import mongoose from "mongoose";

// Configure public DNS resolvers so MongoDB Atlas SRV lookups do not fail on local ISP DNS
try {
  dns.setDefaultResultOrder?.("ipv4first");
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
} catch (dnsErr) {
  console.warn("Unable to override DNS servers; using system DNS:", dnsErr);
}

export type MongoErrorKind = "missing-env" | "srv-dns" | "auth" | "network";

export interface MongoDiagnostic {
  kind: MongoErrorKind;
  message: string;
}

export function classifyMongoError(err: unknown): MongoDiagnostic {
  const e = err as { code?: string; message?: string; syscall?: string };
  const msg = String(e?.message || err || "Unknown MongoDB error");
  const code = String(e?.code || "");

  if (msg.includes("MONGODB_URI")) {
    return {
      kind: "missing-env",
      message: "MONGODB_URI is missing in environment configuration (.env / .env.local).",
    };
  }

  if (
    code === "ECONNREFUSED" &&
    (msg.includes("_mongodb._tcp") || e?.syscall === "querySrv")
  ) {
    return {
      kind: "srv-dns",
      message:
        "DNS SRV lookup (_mongodb._tcp) was refused by local/ISP DNS. Add MONGODB_DIRECT_URI (non-SRV mongodb:// string from Atlas) or verify DNS/network access.",
    };
  }

  if (code === "ENOTFOUND" && msg.includes("_mongodb._tcp")) {
    return {
      kind: "srv-dns",
      message:
        "MongoDB SRV record could not be resolved. Check MONGODB_URI hostname or set MONGODB_DIRECT_URI.",
    };
  }

  if (/auth|Authentication failed|bad auth/i.test(msg)) {
    return {
      kind: "auth",
      message: "MongoDB authentication failed. Verify database username/password in MONGODB_URI.",
    };
  }

  return {
    kind: "network",
    message:
      "Unable to reach MongoDB cluster. Verify MongoDB Atlas Network Access (IP allowlist) and network connectivity.",
  };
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

async function attemptConnect(uri: string): Promise<typeof mongoose> {
  const opts: mongoose.ConnectOptions = {
    bufferCommands: false,
    serverSelectionTimeoutMS: 9000,
    connectTimeoutMS: 9000,
    socketTimeoutMS: 45000,
  };
  return mongoose.connect(uri, opts);
}

async function connectToDatabase(): Promise<typeof mongoose> {
  const mongoUri = process.env.MONGODB_URI?.trim();
  const directUri = process.env.MONGODB_DIRECT_URI?.trim();

  if (!mongoUri && !directUri) {
    throw new Error(
      "MONGODB_URI is not configured. Please define MONGODB_URI (and optionally MONGODB_DIRECT_URI) in .env.local or deployment secrets."
    );
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    // Re-apply public DNS resolvers defensively before SRV connection in dev/HMR workers
    try {
      dns.setDefaultResultOrder?.("ipv4first");
      dns.setServers(["1.1.1.1", "8.8.8.8"]);
    } catch {
      // Fall back to runtime DNS resolver
    }

    const primaryUri = (mongoUri || directUri)!;

    cached.promise = attemptConnect(primaryUri).catch(async (primaryErr: unknown) => {
      const diag = classifyMongoError(primaryErr);

      // Cleanly try non-SRV standard connection string if SRV DNS lookup is blocked locally
      if (
        diag.kind === "srv-dns" &&
        directUri &&
        primaryUri.startsWith("mongodb+srv://")
      ) {
        console.warn(
          "[MongoDB] SRV DNS lookup failed; retrying connection using MONGODB_DIRECT_URI..."
        );
        return attemptConnect(directUri);
      }

      throw primaryErr;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err: unknown) {
    cached.promise = null;
    cached.conn = null;
    const diag = classifyMongoError(err);
    const e = err as { code?: string; message?: string };
    const code = e?.code ? ` (${e.code})` : "";
    console.error(`[MongoDB] Connection error${code}: ${diag.message}`);
    throw err;
  }

  return cached.conn;
}

export default connectToDatabase;
