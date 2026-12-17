import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "session";
function token() {
  const secret = process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || "";
  return crypto.createHmac("sha256", secret).update("leader-session-v1").digest("hex");
}
function safeEqual(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
export async function isAuthed() {
  if (!process.env.ADMIN_PASSWORD) return false;
  const v = (await cookies()).get(COOKIE)?.value;
  return !!v && safeEqual(v, token());
}
export async function requireAuth() {
  if (!(await isAuthed())) redirect("/login");
}
export function checkPassword(pw: string) {
  const real = process.env.ADMIN_PASSWORD;
  return !!real && safeEqual(pw, real);
}
export async function startSession() {
  (await cookies()).set(COOKIE, token(), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 30,
  });
}
export async function endSession() {
  (await cookies()).delete(COOKIE);
}
