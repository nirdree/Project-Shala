import { getDb } from "@/lib/db.js";
import { getCurrentAdmin, unauthorized } from "@/lib/auth.js";
import { v4 as uuidv4 } from "uuid";

export async function GET(request) {
  try {
    const admin = await getCurrentAdmin(request);
    if (!admin) return unauthorized();

    const db = await getDb();
    const { searchParams } = new URL(request.url);

    const q = {};
    const status = searchParams.get("status");
    const domain = searchParams.get("domain");
    const courseType = searchParams.get("courseType");
    const year = searchParams.get("year");
    const branch = searchParams.get("branch");

    if (status) q.status = status;
    if (domain) q.projectDomain = domain;
    if (courseType) q.courseType = courseType;
    if (year) q.year = year;
    if (branch) q.branch = branch;

    const items = await db.collection("projects")
      .find(q, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .limit(1000)
      .toArray();

    return Response.json({ items });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const admin = await getCurrentAdmin(request);
    if (!admin) return unauthorized();

    const db = await getDb();
    const payload = await request.json();

    const doc = {
      year: payload.year || "",
      collegeName: payload.collegeName || "",
      courseType: payload.courseType || "",
      branch: payload.branch || "",
      division: payload.division || "N/A",
      specialization: payload.specialization || "",
      projectName: payload.projectName || "",
      projectDomain: payload.projectDomain || "",
      projectDescription: payload.projectDescription || "",
      techStack: payload.techStack || [],
      projectType: payload.projectType || "",
      driveLink: payload.driveLink || "",
      localPath: payload.localPath || "",
      students: payload.students || [],
      status: payload.status || "pending",
      id: uuidv4(),
      source: "admin_manual",
      submissionId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      listedAt: payload.status === "listed" ? new Date().toISOString() : null,
    };

    await db.collection("projects").insertOne(doc);
    const { _id, ...out } = doc;
    return Response.json(out, { status: 201 });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
