import { getDb } from "@/lib/db.js";

const PUBLIC_PROJECTION = { _id: 0, driveLink: 0, localPath: 0, students: 0 };

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    console.log("Fetching project with id:", id);
    const db = await getDb();
    const proj = await db.collection("projects").findOne(
      { id: id, status: "listed" },
      { projection: PUBLIC_PROJECTION }
    );
    if (!proj) return Response.json({ detail: "Project not found" }, { status: 404 });
    return Response.json(proj);
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
