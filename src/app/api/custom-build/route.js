import { getDb } from "@/lib/db.js";
import { v4 as uuidv4 } from "uuid";

export async function POST(request) {
  try {
    const db = await getDb();
    const payload = await request.json();

    const required = ["firstName", "lastName", "email", "contactNumber", "collegeName",
      "courseType", "branch", "yearOfStudy", "projectDomain", "projectType", "requirements"];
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
      yearOfStudy: payload.yearOfStudy,
      division: payload.division || "N/A",
      projectDomain: payload.projectDomain,
      projectType: payload.projectType,
      projectTitle: payload.projectTitle || "",
      requirements: payload.requirements,
      techPreferences: payload.techPreferences || "",
      deadline: payload.deadline || "",
      budgetRange: payload.budgetRange || "",
      id: uuidv4(),
      status: "new",
      adminNotes: "",
      quotedAmount: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await db.collection("custom_builds").insertOne(doc);
    return Response.json({ success: true, id: doc.id }, { status: 201 });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
