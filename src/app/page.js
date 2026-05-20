import Link from "next/link";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import GlowBlobs from "@/components/site/GlowBlobs";
import StatCounter from "@/components/site/StatCounter";
import Marquee from "@/components/site/Marquee";
import ProjectCard from "@/components/site/ProjectCard";
import { getDb } from "@/lib/db.js";

export const metadata = {
  title: "ProjectShala — Buy, Sell & Build Final Year Projects | India's #1 Student Project Marketplace",
  description:
    "India's #1 student project marketplace. Buy ready-made final year projects, sell your engineering project, or request a custom build. CSE, IT, ECE, Mechanical, MBA, BCA, MCA, Diploma & more.",
  keywords: [
    "buy final year project India",
    "sell final year project online",
    "readymade final year project",
    "final year project marketplace",
    "student project marketplace India",
    "final year project 2025-26",
    "engineering project ideas",
    "buy BE project online",
  ],
  alternates: { canonical: "https://projectshala.in" },
  openGraph: {
    title: "ProjectShala — Buy, Sell & Build Final Year Projects",
    description:
      "India's student project marketplace. Browse real final year projects from 373+ colleges or request a custom build.",
    type: "website",
    url: "https://projectshala.in",
    siteName: "ProjectShala",
    locale: "en_IN",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ProjectShala — Final Year Project Marketplace" }],
  },
  robots: { index: true, follow: true },
};

const CATEGORIES = [
  { name: "React / Web App", color: "from-violet-500 to-blue-500" },
  { name: "Machine Learning", color: "from-blue-500 to-cyan-500" },
  { name: "Deep Learning & Computer Vision", color: "from-fuchsia-500 to-pink-500" },
  { name: "IoT & Embedded Systems (Arduino / ESP32 / Raspberry Pi)", color: "from-amber-500 to-orange-600" },
  { name: "Full-Stack SaaS", color: "from-emerald-500 to-teal-600" },
  { name: "Robotics & Automation", color: "from-rose-500 to-red-600" },
  { name: "Power Electronics & Drives", color: "from-yellow-500 to-amber-600" },
  { name: "Research Paper (IEEE / ACM Format)", color: "from-indigo-500 to-violet-600" },
];

const DEFAULT_STATS = {
  projectsListed: 1200,
  colleges: 373,
  domains: 30,
  studentsHelped: 5000,
};

const DEFAULT_LATEST_PROJECTS = [
  {
    id: "proj-1",
    projectName: "AI-Powered Attendance System",
    projectDomain: "Machine Learning",
    projectType: "Final Year",
    collegeName: "Institute of Engineering",
    branch: "CSE",
    courseType: "B.Tech",
    year: "Final Year",
    techStack: ["Python", "OpenCV", "TensorFlow"],
  },
  {
    id: "proj-2",
    projectName: "Smart Home IoT Dashboard",
    projectDomain: "IoT & Embedded Systems",
    projectType: "Capstone",
    collegeName: "Global Tech College",
    branch: "Electronics",
    courseType: "B.E.",
    year: "Final Year",
    techStack: ["ESP32", "React", "Firebase"],
  },
  {
    id: "proj-3",
    projectName: "Full-Stack SaaS Marketplace",
    projectDomain: "Full-Stack SaaS",
    projectType: "Project",
    collegeName: "National University",
    branch: "IT",
    courseType: "BCA",
    year: "Final Year",
    techStack: ["Next.js", "Node.js", "MongoDB"],
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ProjectShala",
    url: "https://projectshala.in",
    logo: "https://projectshala.in/logo.png",
    contactPoint: { "@type": "ContactPoint", email: "admin@projectshala.in", contactType: "customer support" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ProjectShala",
    url: "https://projectshala.in",
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: "https://projectshala.in/projects?search={search_term_string}" },
      "query-input": "required name=search_term_string",
    },
  },
];

export default async function HomePage() {
  let stats = DEFAULT_STATS;
  let latest = DEFAULT_LATEST_PROJECTS;

  try {
    const db = await getDb();
    const listed = await db.collection("projects").countDocuments({ status: "listed" });
    const colleges = (await db.collection("projects").distinct("collegeName", { status: "listed" })).length;
    const domains = (await db.collection("projects").distinct("projectDomain", { status: "listed" })).length;

    stats = {
      projectsListed: Math.max(listed, 1200),
      colleges: Math.max(colleges, 373),
      domains: Math.max(domains, 30),
      studentsHelped: 5000,
    };

    const latestItems = await db.collection("projects")
      .find({ status: "listed" }, { projection: { _id: 0, driveLink: 0, localPath: 0, students: 0 } })
      .sort({ createdAt: -1 })
      .limit(6)
      .toArray();

    if (latestItems && latestItems.length > 0) {
      latest = latestItems;
    }
  } catch (err) {
    console.warn("Homepage data fetch failed:", err);
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <main className="flex-1" aria-label="Homepage">
        <section className="relative pt-32 pb-24 overflow-hidden" data-testid="hero-section">
          <GlowBlobs />
          <div className="grid-overlay absolute inset-0 opacity-30 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 pill mb-6" data-testid="hero-badge">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                India's #1 Student Project Marketplace
              </div>
              <h1
                className="font-extrabold tracking-tight leading-[1.05]"
                style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
                data-testid="hero-headline"
              >
                Buy, sell &<br />
                <span className="grad-text">build</span> your final year<br />
                <span className="grad-text">project.</span>
              </h1>
              <p className="mt-6 text-white/70 text-lg max-w-2xl leading-relaxed">
                Engineering, MBA, BCS, MCA, Diploma & more. Find real student projects from 373+ colleges or request a custom build by our team.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/projects" className="btn btn-primary" data-testid="hero-browse-cta">
                  Browse Projects
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" className="inline ml-2" aria-hidden>
                    <path fill="currentColor" d="M10 17l5-5-5-5v10z" />
                  </svg>
                </Link>
                <Link href="/sell" className="btn btn-ghost" data-testid="hero-sell-cta">Sell My Project</Link>
                <Link href="/custom-build" className="btn btn-build" data-testid="hero-build-cta">Request Custom Build</Link>
              </div>

              <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { v: stats.projectsListed, s: "+", l: "Projects Listed" },
                  { v: stats.colleges, s: "", l: "Colleges" },
                  { v: stats.domains, s: "+", l: "Domains" },
                  { v: stats.studentsHelped, s: "+", l: "Students Helped" },
                ].map((it, i) => (
                  <div key={i} data-testid={`hero-stat-${i}`}>
                    <div className="text-4xl md:text-5xl font-extrabold grad-text">
                      <StatCounter to={it.v} suffix={it.s} />
                    </div>
                    <div className="text-xs uppercase tracking-wider text-white/60 mt-2">{it.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Marquee />

        <section className="relative py-24" data-testid="categories-section">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="mb-12">
              <div className="text-xs uppercase tracking-[0.2em] text-violet-400 mb-3">Explore by domain</div>
              <h2 className="text-3xl md:text-5xl font-bold">Browse by category</h2>
              <p className="text-white/65 mt-3">From CSE to civil, MBA to mechanical — find projects in 30+ domains.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {CATEGORIES.map((c, i) => (
                <div key={i}>
                  <Link
                    href={`/projects?domain=${encodeURIComponent(c.name)}`}
                    className="glass glass-hover p-5 flex flex-col gap-4 h-full"
                    data-testid={`category-${i}`}
                  >
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center`}>
                      <div className="w-5 h-5 rounded bg-white/10" aria-hidden />
                    </div>
                    <div className="text-[15px] font-semibold leading-snug">{c.name}</div>
                  </Link>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/projects" className="text-violet-300 hover:text-violet-200 text-sm">View all categories →</Link>
            </div>
          </div>
        </section>

        <section className="relative py-24 border-t border-white/5" data-testid="how-section">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="text-center mb-12">
              <div className="text-xs uppercase tracking-[0.2em] text-violet-400 mb-3">3 simple flows</div>
              <h2 className="text-3xl md:text-5xl font-bold">How it works</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <article className="glass p-8 rounded-3xl text-center">
                <div className="text-sm uppercase tracking-[0.2em] text-violet-400 mb-3">Sell</div>
                <div className="text-white font-semibold text-xl mb-4">List your project fast</div>
                <p className="text-white/65 leading-relaxed">Submit project details, drive link and student information. We review and publish within 24–48 hours.</p>
              </article>
              <article className="glass p-8 rounded-3xl text-center">
                <div className="text-sm uppercase tracking-[0.2em] text-blue-400 mb-3">Buy</div>
                <div className="text-white font-semibold text-xl mb-4">Find ready-made projects</div>
                <p className="text-white/65 leading-relaxed">Browse real student projects by college, branch and year. Send an inquiry and we connect you with the seller.</p>
              </article>
              <article className="glass p-8 rounded-3xl text-center">
                <div className="text-sm uppercase tracking-[0.2em] text-amber-400 mb-3">Build</div>
                <div className="text-white font-semibold text-xl mb-4">Request a custom solution</div>
                <p className="text-white/65 leading-relaxed">Tell us your requirements, get a quote and receive a full handover with code, report and demo.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="relative py-24 border-t border-white/5" data-testid="latest-section">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-violet-400 mb-3">Fresh off the press</div>
                <h2 className="text-3xl md:text-5xl font-bold">Latest projects</h2>
              </div>
              <Link href="/projects" className="text-violet-300 hover:text-violet-200 text-sm hidden md:inline">View all →</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {latest.map((p) => <ProjectCard key={p.id} p={p} />)}
            </div>
          </div>
        </section>

        <section className="relative py-20" data-testid="build-cta">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="glass p-10 md:p-14 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />
              <div className="relative grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">Can't find the right one?</div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    We <span className="grad-text-amber">build it</span> for you.
                  </h3>
                  <p className="text-white/65 mb-6">ML, Web, IoT, Embedded, Research & more — our team can build your project from scratch with full handover.</p>
                  <Link href="/custom-build" className="btn btn-build" data-testid="build-cta-btn">
                    Request a build
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" className="inline ml-2" aria-hidden>
                      <path fill="currentColor" d="M10 17l5-5-5-5v10z" />
                    </svg>
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {CATEGORIES.slice(0, 6).map((c, i) => (
                    <div key={i} className="glass p-4 flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${c.color} flex items-center justify-center`}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <circle cx="12" cy="12" r="8" fill="rgba(255,255,255,0.12)" />
                        </svg>
                      </div>
                      <div className="text-[11px] text-center text-white/65 leading-tight">{c.name.split("(")[0].trim()}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
