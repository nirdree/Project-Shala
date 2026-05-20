// scripts/seed.js  — run once at deploy time: node scripts/seed.js
import { MongoClient } from "mongodb";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import { config } from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: join(__dirname, "../.env.local") });

const client = new MongoClient(process.env.MONGO_URL);

async function seed() {
  await client.connect();
  const db = client.db(process.env.DB_NAME);

  // Indexes
  await db.collection("projects").createIndex({ status: 1 });
  await db.collection("projects").createIndex({ projectDomain: 1 });
  await db.collection("projects").createIndex({ courseType: 1 });
  await db.collection("admins").createIndex({ email: 1 }, { unique: true });

  // Seed admin
  const email = process.env.ADMIN_EMAIL.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const passwordHash = bcrypt.hashSync(password, 10);

  const existing = await db.collection("admins").findOne({ email });
  if (!existing) {
    await db.collection("admins").insertOne({
      id: uuidv4(),
      email,
      name: "ProjectShala Admin",
      passwordHash,
      createdAt: new Date().toISOString(),
    });
    console.log(`✅ Seeded admin: ${email}`);
  } else {
    // Update password if changed
    const same = bcrypt.compareSync(password, existing.passwordHash || "");
    if (!same) {
      await db.collection("admins").updateOne({ email }, { $set: { passwordHash } });
      console.log(`🔄 Updated admin password: ${email}`);
    } else {
      console.log(`ℹ️  Admin already exists: ${email}`);
    }
  }

  await client.close();
  console.log("Done.");
}

seed().catch(e => { console.error(e); process.exit(1); });
