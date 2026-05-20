import { getCurrentAdmin, unauthorized } from "@/lib/auth.js";

export async function GET(request) {
  try {
    const admin = await getCurrentAdmin(request);
    if (!admin) return unauthorized();
    return Response.json({ admin });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
