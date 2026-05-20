import { getDb } from "@/lib/db.js";
import { getCurrentAdmin, unauthorized } from "@/lib/auth.js";

export async function GET(request) {
  try {
    const admin = await getCurrentAdmin(request);
    if (!admin) return unauthorized();

    const db = await getDb();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const q = {};
    if (status) q.status = status;

    const items = await db.collection("sell_submissions")
      .find(q, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .limit(500)
      .toArray();

    return Response.json({ items });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
