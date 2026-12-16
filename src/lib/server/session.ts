import crypto from "crypto";
import { cookies } from "next/headers";
import { ActiveContext } from "../types";

export const SESSION_COOKIE_NAME = "pac_session";

function getSessionSecret(): string {
  return process.env.SESSION_SECRET || "pesantun-pac-tahunan-dev-session-secret";
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");
}

/**
 * Membuat token sesi bertanda tangan HMAC-SHA256 untuk disimpan di HTTP-only cookie.
 */
export function createSessionToken(context: ActiveContext): string {
  const payload = {
    context,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 hari
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = signPayload(payloadB64);
  return `${payloadB64}.${signature}`;
}

/**
 * Memverifikasi token sesi dan mengembalikan ActiveContext jika valid & belum kedaluwarsa.
 */
export function verifySessionToken(token: string): ActiveContext | null {
  if (!token || !token.includes(".")) return null;
  const [payloadB64, signature] = token.split(".");
  if (!payloadB64 || !signature) return null;

  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");

  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    if (!decoded.exp || Date.now() > decoded.exp) {
      return null;
    }
    return decoded.context as ActiveContext;
  } catch {
    return null;
  }
}

/**
 * Membaca sesi aktif dari HTTP-only cookie pada request server.
 */
export async function getSessionFromCookies(): Promise<ActiveContext | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}
