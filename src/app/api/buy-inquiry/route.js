import { getDb } from "@/lib/db.js";
import { v4 as uuidv4 } from "uuid";

export async function POST(request) {
  try {
    const db = await getDb();
    const payload = await request.json();

    const required = ["projectId", "firstName", "lastName", "email", "contactNumber",
      "collegeName", "courseType", "branch", "yearOfStudy", "whyDoYouNeedIt"];
    for (const f of required) {
      if (!payload[f]) return Response.json({ detail: `${f} is required` }, { status: 422 });
    }

    const proj = await db.collection("projects").findOne(
      { id: payload.projectId },
      { projection: { _id: 0, projectName: 1 } }
    );

    const doc = {
      projectId: payload.projectId,
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      contactNumber: payload.contactNumber,
      collegeName: payload.collegeName,
      courseType: payload.courseType,
      branch: payload.branch,
      yearOfStudy: payload.yearOfStudy,
      whyDoYouNeedIt: payload.whyDoYouNeedIt,
      whenNeededBy: payload.whenNeededBy || "",
      modificationsNeeded: payload.modificationsNeeded || "",
      projectName: proj?.projectName || "",
      id: uuidv4(),
      status: "new",
      adminNotes: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await db.collection("buy_inquiries").insertOne(doc);
    return Response.json({ success: true, id: doc.id }, { status: 201 });
  } catch (e) {
    return Response.json({ detail: e.message }, { status: 500 });
  }
}
