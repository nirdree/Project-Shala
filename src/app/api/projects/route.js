import { getDb } from "@/lib/db.js";
import { getCurrentAdmin } from "@/lib/auth.js";
import { v4 as uuidv4 } from "uuid";

const PUBLIC_PROJECTION = { _id: 0, driveLink: 0, localPath: 0, students: 0 };

export async function GET(request) {
  try {
    const db = await getDb();
    const { searchParams } = new URL(request.url);

    const domain = searchParams.get("domain");
    const courseType = searchParams.get("courseType");
    const branch = searchParams.get("branch");
    const year = searchParams.get("year");
    const projectType = searchParams.get("projectType");
    const search = searchParams.get("search");
    const sort = searchParams.get("sort") || "newest";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(100, parseInt(searchParams.get("limit") || "12"));

    const q = { status: "listed" };
    if (domain) q.projectDomain = { $in: domain.split(",") };
    if (courseType) q.courseType = { $in: courseType.split(",") };
    if (branch) q.branch = { $in: branch.split(",") };
    if (year) q.year = year;
    if (projectType && projectType !== "All") q.projectType = projectType;
    if (search) q.projectName = { $regex: search, $options: "i" };

    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      az: { projectName: 1 },
      za: { projectName: -1 },
    };
    const sortSpec = sortMap[sort] || sortMap.newest;
    const skip = (page - 1) * limit;

    const [total, items] = await Promise.all([
      db.collection("projects").countDocuments(q),
      db.collection("projects").find(q, { projection: PUBLIC_PROJECTION })
        .sort(sortSpec).skip(skip).limit(limit).toArray(),
    ]);

    return Response.json({ items, total, page, limit });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const db = await getDb();
    const admin = await getCurrentAdmin(request);
    if (!admin) return Response.json({ detail: "Not authenticated" }, { status: 401 });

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
