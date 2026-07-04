import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET: string = process.env.JWT_SECRET ?? "";
if (!JWT_SECRET) {
  throw new Error(
    "Missing JWT_SECRET environment variable. Set it in your .env.local file.",
  );
}

export interface SessionPayload {
  userId: string;
  teamId: string | null;
}

/**
 * Extracts and verifies the JWT session token from the request cookies.
 * Returns `null` if no valid token is present.
 *
 * Usage:
 *   const session = parseSessionToken(request);
 *   if (!session) { return 401; }
 */
export function parseSessionToken(request: NextRequest): SessionPayload | null {
  const token = request.cookies.get("session")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as unknown as SessionPayload;
    return decoded;
  } catch (err) {
    console.error("[AUTH] Invalid or expired session token:", err);
    return null;
  }
}
