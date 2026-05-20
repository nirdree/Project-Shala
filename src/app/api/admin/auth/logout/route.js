import { COOKIE_NAME } from "@/lib/auth.js";

export async function POST() {
  const res = Response.json({ success: true });
  res.headers.set(
    "Set-Cookie",
    `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=None; Path=/; Max-Age=0`
  );
  return res;
}
