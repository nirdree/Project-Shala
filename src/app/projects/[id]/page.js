import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/site/NavbarServer";
import Footer from "@/components/site/Footer";
import ProjectCard from "@/components/site/ProjectCard";
import { getDb } from "@/lib/db";
import { domainColor } from "@/lib/constants";
import ProjectDetailClient from "./ProjectDetailClient";

const BASE = "https://projectshala.in";

// ─── Category SEO landing pages ──────────────────────────────────────────────
const CATEGORY_CONFIG = {
  "machine-learning-projects": {
    title: "Machine Learning Final Year Projects 2025-26 | Buy & Sell",
    description: "Browse machine learning final year projects for CSE, IT & AI students. Face recognition, plant disease detection, sentiment analysis, fraud detection & more. Buy with source code.",
    h1: "Machine Learning Final Year Projects",
    intro: "Find real machine learning final year projects built by engineering students. Python, TensorFlow, scikit-learn, OpenCV projects with full source code and documentation.",
    domain: "Machine Learning",
    keywords: ["machine learning final year project", "ML project CSE", "python final year project", "AI project ideas 2025-26"],
  },
  "web-development-projects": {
    title: "Web Development Final Year Projects for CSE IT Students | ProjectShala",
    description: "Browse web development final year projects — hospital management, e-commerce, job portals, college management systems & more. Full stack projects with source code.",
    h1: "Web Development Final Year Projects",
    intro: "Real web development projects from CSE and IT students. React, Node.js, PHP, Django, MERN stack projects with complete source code and project report.",
    domain: "React / Web App",
    keywords: ["web development final year project", "MERN stack final year project", "react final year project", "full stack project CSE"],
  },
  "iot-embedded-projects": {
    title: "IoT & Embedded Systems Final Year Projects for ECE ENTC | ProjectShala",
    description: "Browse IoT and embedded systems final year projects — smart home, health monitoring, smart farming, gas detection & more. Arduino, ESP32, Raspberry Pi projects.",
    h1: "IoT & Embedded Systems Final Year Projects",
    intro: "Real IoT and embedded systems projects from ECE and ENTC students. Arduino, ESP32, Raspberry Pi projects with circuit diagrams and full documentation.",
    domain: "IoT & Embedded Systems (Arduino / ESP32 / Raspberry Pi)",
    keywords: ["IoT final year project", "embedded systems project ECE", "arduino project engineering", "ESP32 project ideas"],
  },
  "deep-learning-projects": {
    title: "Deep Learning & Computer Vision Final Year Projects | ProjectShala",
    description: "Browse deep learning and computer vision final year projects — brain tumor detection, object detection, face mask detection, emotion recognition & more.",
    h1: "Deep Learning & Computer Vision Final Year Projects",
    intro: "Real deep learning projects from AI and CSE students. CNN, YOLO, ResNet, PyTorch, Keras projects with datasets, trained models and full source code.",
    domain: "Deep Learning & Computer Vision",
    keywords: ["deep learning final year project", "computer vision project CSE", "CNN project ideas", "object detection final year project"],
  },
  "full-stack-projects": {
    title: "Full Stack SaaS Final Year Projects MERN React Node | ProjectShala",
    description: "Browse full stack SaaS final year projects — task managers, booking systems, marketplaces & more. MERN, Next.js, Node.js projects with complete source code.",
    h1: "Full Stack SaaS Final Year Projects",
    intro: "Real full stack SaaS projects from CSE and IT students. MERN stack, Next.js, Node.js, MongoDB projects with API documentation and deployment guides.",
    domain: "Full-Stack SaaS",
    keywords: ["full stack final year project", "MERN stack project", "nodejs final year project", "SaaS project ideas CSE"],
  },
  "data-science-projects": {
    title: "Data Science & Analytics Final Year Projects | ProjectShala",
    description: "Browse data science final year projects — stock prediction, customer churn, sales forecasting, EDA projects & more. Python, Pandas, Power BI, Tableau projects.",
    h1: "Data Science & Analytics Final Year Projects",
    intro: "Real data science projects from AI, CSE and IT students. Python, Pandas, NumPy, Power BI, Tableau projects with datasets and Jupyter notebooks.",
    domain: "Data Science & Analytics",
    keywords: ["data science final year project", "analytics project CSE", "python data science project", "power BI final year project"],
  },
  "mechanical-projects": {
    title: "Mechanical Engineering Final Year Projects 2025-26 | ProjectShala",
    description: "Browse mechanical engineering final year projects — solar vehicles, hydraulic arms, CNC routers, heat exchangers, automation projects & more.",
    h1: "Mechanical Engineering Final Year Projects",
    intro: "Real mechanical engineering projects from BE and B.Tech students. CAD/CAM, automation, robotics, thermal and manufacturing projects with full reports.",
    domain: "Robotics & Automation",
    keywords: ["mechanical engineering final year project", "mechanical project ideas BE", "CAD CAM project", "automation project mechanical"],
  },
  "civil-projects": {
    title: "Civil Engineering Final Year Projects | ProjectShala",
    description: "Browse civil engineering final year projects — smart city, water management, structural analysis, green building, transportation projects & more.",
    h1: "Civil Engineering Final Year Projects",
    intro: "Real civil engineering projects from BE and B.Tech students. Structural, environmental, transportation and construction management projects with full documentation.",
    domain: "Civil Engineering",
    keywords: ["civil engineering final year project", "civil project ideas BE", "structural engineering project", "smart city project civil"],
  },
  "mba-projects": {
    title: "MBA Final Year Project Topics & Ideas 2025-26 | ProjectShala",
    description: "Browse MBA and MMS final year project topics — marketing, finance, HR, operations, supply chain & more. Research projects with full report and documentation.",
    h1: "MBA & MMS Final Year Projects",
    intro: "Real MBA and MMS final year projects from students across India. Marketing, finance, HR, operations and strategy projects with complete research reports.",
    domain: "Case Study (MBA / BBA)",
    keywords: ["MBA final year project", "MBA project topics 2025-26", "MMS final year project Maharashtra", "MBA marketing finance HR project"],
  },
  "bca-projects": {
    title: "BCA Final Year Projects with Source Code | ProjectShala",
    description: "Browse BCA final year projects — web apps, PHP projects, Java projects, Python projects & more. Complete source code and documentation for BCA students.",
    h1: "BCA Final Year Projects",
    intro: "Real BCA final year projects with complete source code. PHP, Java, Python, web application projects for Bachelor of Computer Applications students.",
    domain: "BCS / BCA Final Year Project",
    keywords: ["BCA final year project", "BCA project ideas", "BCA project with source code", "BCA PHP java python project"],
  },
  "mca-projects": {
    title: "MCA Final Year Projects 2025-26 | ProjectShala",
    description: "Browse MCA final year projects — web applications, database projects, ML projects & more. Complete source code and documentation for MCA students.",
    h1: "MCA Final Year Projects",
    intro: "Real MCA final year projects with complete source code and documentation. Web application, database, machine learning and software engineering projects.",
    domain: "MCA Final Year Project",
    keywords: ["MCA final year project", "MCA project ideas 2025", "MCA project with source code", "MCA web application project"],
  },
  "diploma-projects": {
    title: "Diploma Engineering Final Year Projects Maharashtra | ProjectShala",
    description: "Browse diploma and polytechnic final year projects — CSE, mechanical, ENTC, electrical & more. Maharashtra diploma projects with full report and documentation.",
    h1: "Diploma Engineering Final Year Projects",
    intro: "Real diploma and polytechnic final year projects from Maharashtra students. CSE, mechanical, ENTC and electrical projects with complete reports.",
    domain: "Diploma (Polytechnic) Final Year Project",
    keywords: ["diploma final year project", "polytechnic project ideas", "diploma project Maharashtra", "diploma CSE mechanical ENTC project"],
  },
  "robotics-projects": {
    title: "Robotics & Automation Final Year Projects | ProjectShala",
    description: "Browse robotics and automation final year projects — line follower, obstacle avoiding, arm robots, drone projects & more. Arduino, Raspberry Pi robotics projects.",
    h1: "Robotics & Automation Final Year Projects",
    intro: "Real robotics and automation projects from mechanical, ECE and CSE students. Line follower, obstacle avoiding, arm robots and industrial automation projects.",
    domain: "Robotics & Automation",
    keywords: ["robotics final year project", "automation project engineering", "line follower robot project", "drone project engineering"],
  },
  "vlsi-projects": {
    title: "VLSI Circuit Design Final Year Projects for ECE | ProjectShala",
    description: "Browse VLSI and circuit design final year projects for ECE and ENTC students. Digital design, FPGA, Verilog, VHDL projects with full documentation.",
    h1: "VLSI & Circuit Design Final Year Projects",
    intro: "Real VLSI and circuit design projects from ECE and ENTC students. FPGA, Verilog, VHDL, digital design and PCB projects with complete documentation.",
    domain: "VLSI & Circuit Design",
    keywords: ["VLSI final year project", "VLSI design project ECE", "FPGA project ideas", "Verilog VHDL final year project"],
  },
  "blockchain-projects": {
    title: "Blockchain & Web3 Final Year Projects | ProjectShala",
    description: "Browse blockchain and Web3 final year projects — DeFi, NFT marketplace, supply chain, voting systems & more. Solidity, Ethereum, smart contract projects.",
    h1: "Blockchain & Web3 Final Year Projects",
    intro: "Real blockchain and Web3 projects from CSE and IT students. Solidity, Ethereum, smart contracts, DeFi and NFT projects with full source code.",
    domain: "Blockchain / Web3",
    keywords: ["blockchain final year project", "web3 project CSE", "solidity smart contract project", "ethereum final year project"],
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
async function getProject(id) {
  try {
    const db = await getDb();
    return await db
      .collection("projects")
      .findOne({ id, status: "listed" }, { projection: { _id: 0, driveLink: 0, localPath: 0 } });
  } catch {
    return null;
  }
}

async function getCategoryProjects(domain) {
  try {
    const db = await getDb();
    return await db
      .collection("projects")
      .find({ status: "listed", projectDomain: domain }, { projection: { _id: 0, driveLink: 0, localPath: 0, students: 0 } })
      .sort({ createdAt: -1 })
      .limit(24)
      .toArray();
  } catch {
    return [];
  }
}

// ─── Metadata ────────────────────────────────────────────────────────────────
export async function generateMetadata({ params }) {
  const { id } = params;

  // Category page
  const cfg = CATEGORY_CONFIG[id];
  if (cfg) {
    return {
      title: cfg.title,
      description: cfg.description,
      keywords: cfg.keywords,
      alternates: { canonical: `${BASE}/projects/${id}` },
      openGraph: {
        title: cfg.title,
        description: cfg.description,
        type: "website",
        url: `${BASE}/projects/${id}`,
        siteName: "ProjectShala",
      },
      robots: { index: true, follow: true },
    };
  }

  // Individual project page
  const p = await getProject(id);
  if (!p) return { title: "Project Not Found" };

  const title = `${p.projectName} — ${p.projectDomain} Final Year Project`;
  const description = p.projectDescription
    ? p.projectDescription.slice(0, 155)
    : `${p.projectName} — a ${p.projectDomain} final year project for ${p.courseType} students from ${p.collegeName}. Branch: ${p.branch}, Year: ${p.year}.`;

  return {
    title,
    description,
    keywords: [
      p.projectDomain,
      `${p.branch} final year project`,
      `${p.courseType} project`,
      p.projectName,
      "buy final year project",
      "student project India",
      ...(p.techStack || []),
    ],
    alternates: { canonical: `${BASE}/projects/${p.id}` },
    openGraph: {
      title,
      description,
      type: "website",
      url: `${BASE}/projects/${p.id}`,
      siteName: "ProjectShala",
    },
    robots: { index: true, follow: true },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function ProjectOrCategoryPage({ params }) {
  const { id } = params;

  // ── Category landing page ──
  const cfg = CATEGORY_CONFIG[id];
  if (cfg) {
    const projects = await getCategoryProjects(cfg.domain);

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: cfg.h1,
      description: cfg.description,
      url: `${BASE}/projects/${id}`,
      isPartOf: { "@type": "WebSite", name: "ProjectShala", url: BASE },
    };

    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navbar />
        <main className="pt-28 pb-24 max-w-7xl mx-auto px-5 lg:px-8">
          <div className="mb-4 flex items-center gap-1.5 text-xs text-white/45">
            <Link href="/projects" className="hover:text-white">Projects</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">{cfg.h1}</span>
          </div>

          <div className="mb-12 max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4">{cfg.h1}</h1>
            <p className="text-white/65 leading-relaxed">{cfg.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/projects?domain=${encodeURIComponent(cfg.domain)}`} className="btn btn-primary">
                Browse all {cfg.domain} projects →
              </Link>
              <Link href="/custom-build" className="btn btn-build">Request custom build</Link>
            </div>
          </div>

          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((p) => <ProjectCard key={p.id} p={p} />)}
            </div>
          ) : (
            <div className="glass p-12 text-center">
              <p className="text-white/55 mb-4">No projects listed in this category yet.</p>
              <Link href="/projects" className="text-violet-300 hover:text-violet-200 text-sm">Browse all projects →</Link>
            </div>
          )}

          <div className="mt-16 glass p-8 md:p-12">
            <h2 className="text-2xl font-bold mb-3">Sell your {cfg.domain} project</h2>
            <p className="text-white/65 mb-5">
              Have a {cfg.domain} project from your final year? List it on ProjectShala and earn from your hard work.
            </p>
            <Link href="/sell" className="btn btn-ghost">List your project →</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // ── Individual project detail page ──
  const p = await getProject(id);
  if (!p) notFound();

  const color = domainColor(p.projectDomain);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.projectName,
    description: p.projectDescription || `${p.projectName} — ${p.projectDomain} final year project`,
    category: p.projectDomain,
    brand: { "@type": "Organization", name: "ProjectShala" },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "INR",
      seller: { "@type": "Organization", name: "ProjectShala" },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <div className="pt-24 pb-24 max-w-3xl mx-auto px-5" data-testid="project-detail-page">
        <div className="flex items-center gap-1.5 text-xs text-white/45 mb-6 flex-wrap">
          <Link href="/projects" className="hover:text-white">Projects</Link>
          <ChevronRight size={12} />
          <Link href={`/projects?domain=${encodeURIComponent(p.projectDomain)}`} className="hover:text-white">{p.projectDomain}</Link>
          <ChevronRight size={12} />
          <span className="text-white/70 truncate">{p.projectName}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-5">
          <span className={`pill bg-gradient-to-r ${color} text-white border-0`}>{p.projectDomain}</span>
          <span className="pill">{p.projectType}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">{p.projectName}</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-sm">
          {[
            ["Year", p.year], ["Course", p.courseType], ["Branch", p.branch], ["Division", p.division || "—"],
          ].map(([k, v]) => (
            <div key={k} className="glass p-4">
              <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">{k}</div>
              <div className="text-white/85 text-xs leading-snug">{v}</div>
            </div>
          ))}
        </div>

        <div className="glass p-5 mb-6">
          <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">College</div>
          <div className="text-white/85">{p.collegeName}</div>
        </div>

        {p.projectDescription && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3">About this project</h2>
            <p className="text-white/70 leading-relaxed">{p.projectDescription}</p>
          </div>
        )}

        {p.techStack?.length > 0 && (
          <div className="mb-10">
            <h3 className="text-xs uppercase tracking-wider text-white/45 mb-3">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {p.techStack.map((t, i) => (
                <span key={i} className="pill">{t}</span>
              ))}
            </div>
          </div>
        )}

        <ProjectDetailClient projectId={p.id} />
      </div>
      <Footer />
    </>
  );
}
