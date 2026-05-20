import { getDb } from "@/lib/db.js";
import { getCurrentAdmin, unauthorized } from "@/lib/auth.js";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const admin = await getCurrentAdmin(request);
    if (!admin) return unauthorized();

    const db = await getDb();
    const p = await db.collection("projects").findOne(
      { id: id },
      { projection: { _id: 0 } }
    );
    if (!p) return Response.json({ detail: "Not found" }, { status: 404 });
    return Response.json(p);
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
    const existing = await db.collection("projects").findOne(
      { id: id },
      { projection: { _id: 0 } }
    );
    if (!existing) return Response.json({ detail: "Not found" }, { status: 404 });

    const payload = await request.json();
    delete payload._id;
    delete payload.id;
    payload.updatedAt = new Date().toISOString();

    if (payload.status === "listed" && existing.status !== "listed") {
      payload.listedAt = new Date().toISOString();
    }

    await db.collection("projects").updateOne({ id: id }, { $set: payload });
    const updated = await db.collection("projects").findOne(
      { id: id },
      { projection: { _id: 0 } }
    );
    return Response.json(updated);
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const admin = await getCurrentAdmin(request);
    if (!admin) return unauthorized();

    const db = await getDb();
    const res = await db.collection("projects").deleteOne({ id: id });
    if (res.deletedCount === 0) return Response.json({ detail: "Not found" }, { status: 404 });
    return Response.json({ success: true });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
