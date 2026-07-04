import crypto from "crypto";

/**
 * Generates a unique team invite token in the format `D3LTA-XXXXXX`
 * where X is a base-36 character (A-Z, 0-9).
 *
 * Uses crypto.randomBytes(4) to get 4 bytes of entropy, then encodes
 * as a base-36 integer and truncates to the last 6 uppercase characters
 * to guarantee full `[A-Z0-9]` range coverage.
 */
export function generateInviteToken(): string {
  const bytes = crypto.randomBytes(4);
  const hex = bytes.toString("hex");
  const decimal = parseInt(hex, 16);
  const base36 = decimal.toString(36).toUpperCase();
  // Take the last 6 characters, pad if needed
  const slug = base36.slice(-6).padStart(6, "0");
  return `D3LTA-${slug}`;
}
