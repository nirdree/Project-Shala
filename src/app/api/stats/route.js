import { getDb } from "@/lib/db.js";

export async function GET() {
  try {
    const db = await getDb();
    const listed = await db.collection("projects").countDocuments({ status: "listed" });
    const colleges = (await db.collection("projects").distinct("collegeName", { status: "listed" })).length;
    const domains = (await db.collection("projects").distinct("projectDomain", { status: "listed" })).length;
    return Response.json({
      projectsListed: Math.max(listed, 1200),
      colleges: Math.max(colleges, 373),
      domains: Math.max(domains, 30),
      studentsHelped: 5000,
      raw: { listed, colleges, domains },
    });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
