import connectToDatabase from "./mongodb";
import Admin from "@/models/Admin";
import { getCurrentSession } from "./customerAuth";

export async function verifyAdmin(authHeader: string | null) {
  if (!authHeader) return false;

  try {
    await connectToDatabase();
    const admin = await Admin.findOne({ password: authHeader });
    return !!admin;
  } catch (error) {
    console.error("Admin verification error:", error);
    return false;
  }
}

/**
 * Supports either existing legacy x-admin-auth header OR a signed admin session cookie.
 */
export async function verifyAdminRequest(req: Request): Promise<boolean> {
  const authHeader = req.headers.get("x-admin-auth");
  if (authHeader && (await verifyAdmin(authHeader))) {
    return true;
  }

  const session = await getCurrentSession();
  if (session && session.role === "admin") {
    return true;
  }

  return false;
}
