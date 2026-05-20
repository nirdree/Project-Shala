import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getDb } from "./db.js";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_ALGO = "HS256";
export const COOKIE_NAME = "ps_admin_token";

export function nowIso() {
  return new Date().toISOString();
}

export function hashPassword(pw) {
  return bcrypt.hashSync(pw, 10);
}

export function verifyPassword(pw, hashed) {
  try {
    return bcrypt.compareSync(pw, hashed);
  } catch {
    return false;
  }
}

export function makeToken(adminId, email) {
  return jwt.sign(
    { sub: adminId, email, type: "admin" },
    JWT_SECRET,
    { algorithm: JWT_ALGO, expiresIn: "7d" }
  );
}

export async function getCurrentAdmin(request) {
  let token = request.cookies?.get?.(COOKIE_NAME)?.value;
  if (!token) {
    const auth = request.headers.get("authorization") || "";
    if (auth.startsWith("Bearer ")) token = auth.slice(7);
  }
  if (!token) return null;
  try {
    const payload = jwt.verify(token, JWT_SECRET, { algorithms: [JWT_ALGO] });
    const db = await getDb();
    const admin = await db.collection("admins").findOne(
      { id: payload.sub },
      { projection: { _id: 0, passwordHash: 0 } }
    );
    return admin || null;
  } catch {
    return null;
  }
}

export function unauthorized(detail = "Not authenticated") {
  return Response.json({ detail }, { status: 401 });
}
