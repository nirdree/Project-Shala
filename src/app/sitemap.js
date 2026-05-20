import { getDb } from "@/lib/db";

const BASE = "https://projectshala.in";

const STATIC_ROUTES = [
  { url: "/", priority: 1.0, changeFrequency: "daily" },
  { url: "/projects", priority: 0.9, changeFrequency: "daily" },
  { url: "/sell", priority: 0.8, changeFrequency: "monthly" },
  { url: "/custom-build", priority: 0.8, changeFrequency: "monthly" },
  { url: "/how-it-works", priority: 0.7, changeFrequency: "monthly" },
  // Category SEO landing pages
  { url: "/projects/machine-learning-projects", priority: 0.85, changeFrequency: "weekly" },
  { url: "/projects/web-development-projects", priority: 0.85, changeFrequency: "weekly" },
  { url: "/projects/iot-embedded-projects", priority: 0.85, changeFrequency: "weekly" },
  { url: "/projects/deep-learning-projects", priority: 0.85, changeFrequency: "weekly" },
  { url: "/projects/full-stack-projects", priority: 0.85, changeFrequency: "weekly" },
  { url: "/projects/data-science-projects", priority: 0.85, changeFrequency: "weekly" },
  { url: "/projects/mechanical-projects", priority: 0.85, changeFrequency: "weekly" },
  { url: "/projects/civil-projects", priority: 0.8, changeFrequency: "weekly" },
  { url: "/projects/mba-projects", priority: 0.85, changeFrequency: "weekly" },
  { url: "/projects/bca-projects", priority: 0.8, changeFrequency: "weekly" },
  { url: "/projects/mca-projects", priority: 0.8, changeFrequency: "weekly" },
  { url: "/projects/diploma-projects", priority: 0.8, changeFrequency: "weekly" },
  { url: "/projects/robotics-projects", priority: 0.8, changeFrequency: "weekly" },
  { url: "/projects/vlsi-projects", priority: 0.75, changeFrequency: "weekly" },
  { url: "/projects/blockchain-projects", priority: 0.75, changeFrequency: "weekly" },
];

export default async function sitemap() {
  const staticEntries = STATIC_ROUTES.map(({ url, priority, changeFrequency }) => ({
    url: `${BASE}${url}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));

  let projectEntries = [];
  try {
    const db = await getDb();
    const projects = await db
      .collection("projects")
      .find({ status: "listed" }, { projection: { id: 1, updatedAt: 1, createdAt: 1 } })
      .toArray();

    projectEntries = projects.map((p) => ({
      url: `${BASE}/projects/${p.id}`,
      lastModified: p.updatedAt || p.createdAt || new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    }));
  } catch {
    // DB unavailable during build — static routes still exported
  }

  return [...staticEntries, ...projectEntries];
}
