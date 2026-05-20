import { getDb } from "@/lib/auth.js";
import { verifyPassword, makeToken, COOKIE_NAME } from "@/lib/auth.js";
import { getDb as _getDb } from "@/lib/db.js";

export async function POST(request) {
  try {
    const db = await _getDb();
    const { email, password } = await request.json();
    if (!email || !password)
      return Response.json({ detail: "email and password required" }, { status: 422 });

    const admin = await db.collection("admins").findOne({ email: email.toLowerCase() });
    if (!admin || !verifyPassword(password, admin.passwordHash))
      return Response.json({ detail: "Invalid credentials" }, { status: 401 });

    const token = makeToken(admin.id, admin.email);

    const res = Response.json({
      success: true,
      token,
      admin: { id: admin.id, email: admin.email, name: admin.name || "" },
    });

    const isProd = process.env.NODE_ENV === "production";
    res.headers.set(
      "Set-Cookie",
      `${COOKIE_NAME}=${token}; HttpOnly; ${isProd ? "Secure; SameSite=None" : "SameSite=Lax"}; Path=/; Max-Age=${60 * 60 * 24 * 7}`
    );

    return res;
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
