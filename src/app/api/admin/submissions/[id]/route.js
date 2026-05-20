import { getDb } from "@/lib/db.js";
import { getCurrentAdmin, unauthorized } from "@/lib/auth.js";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const admin = await getCurrentAdmin(request);
    if (!admin) return unauthorized();

    const db = await getDb();
    const s = await db.collection("sell_submissions").findOne(
      { id: id },
      { projection: { _id: 0 } }
    );
    if (!s) return Response.json({ detail: "Not found" }, { status: 404 });
    return Response.json(s);
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const admin = await getCurrentAdmin(request);
    if (!admin) return unauthorized();

    const db = await getDb();
    const body = await request.json();

    const update = {};
    if (body.status != null) update.status = body.status;
    if (body.adminNotes != null) update.adminNotes = body.adminNotes;
    if (body.quotedAmount != null) update.quotedAmount = body.quotedAmount;
    update.updatedAt = new Date().toISOString();
    if (body.status === "approved" || body.status === "rejected") {
      update.reviewedAt = new Date().toISOString();
    }

    const res = await db.collection("sell_submissions").updateOne({ id: id }, { $set: update });
    if (res.matchedCount === 0) return Response.json({ detail: "Not found" }, { status: 404 });
    return Response.json({ success: true });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
