import { getDb } from "@/lib/db.js";
import { getCurrentAdmin, unauthorized } from "@/lib/auth.js";

export async function GET(request) {
  try {
    const admin = await getCurrentAdmin(request);
    if (!admin) return unauthorized();

    const db = await getDb();

    const [listed, pending, newInq, openBuilds, sold] = await Promise.all([
      db.collection("projects").countDocuments({ status: "listed" }),
      db.collection("sell_submissions").countDocuments({ status: "new" }),
      db.collection("buy_inquiries").countDocuments({ status: "new" }),
      db.collection("custom_builds").countDocuments({ status: { $in: ["new", "quoted", "in_progress"] } }),
      db.collection("projects").countDocuments({ status: "sold" }),
    ]);

    const [subs, inqs, builds] = await Promise.all([
      db.collection("sell_submissions").find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(5).toArray(),
      db.collection("buy_inquiries").find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(5).toArray(),
      db.collection("custom_builds").find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(5).toArray(),
    ]);

    const recent = [
      ...subs.map(s => ({ type: "submission", label: `New submission: ${s.projectName || ""}`, at: s.createdAt, id: s.id })),
      ...inqs.map(i => ({ type: "inquiry", label: `Inquiry for: ${i.projectName || ""}`, at: i.createdAt, id: i.id })),
      ...builds.map(c => ({ type: "build", label: `Build request: ${c.projectTitle || c.projectDomain || ""}`, at: c.createdAt, id: c.id })),
    ].sort((a, b) => (b.at || "").localeCompare(a.at || "")).slice(0, 15);

    return Response.json({ listed, pending, newInquiries: newInq, openBuilds, sold, recent });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
