import { getDb } from "@/lib/db.js";
import { v4 as uuidv4 } from "uuid";

export async function POST(request) {
  try {
    const db = await getDb();
    const payload = await request.json();

    const required = ["firstName", "lastName", "email", "contactNumber", "collegeName",
      "courseType", "branch", "year", "projectName", "projectDomain", "projectType", "driveLink"];
    for (const f of required) {
      if (!payload[f]) return Response.json({ detail: `${f} is required` }, { status: 422 });
    }

    const doc = {
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      contactNumber: payload.contactNumber,
      collegeName: payload.collegeName,
      courseType: payload.courseType,
      branch: payload.branch,
      year: payload.year,
      division: payload.division || "N/A",
      projectName: payload.projectName,
      projectDomain: payload.projectDomain,
      projectType: payload.projectType,
      techStack: payload.techStack || "",
      projectDescription: payload.projectDescription || "",
      driveLink: payload.driveLink,
      additionalNotes: payload.additionalNotes || "",
      id: uuidv4(),
      status: "new",
      adminNotes: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await db.collection("sell_submissions").insertOne(doc);
    return Response.json({ success: true, id: doc.id }, { status: 201 });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
