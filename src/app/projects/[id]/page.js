'use client'

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowRight, ChevronRight, Hammer } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { api } from "@/lib/api";
import { domainColor } from "@/lib/constants";

export default function ProjectDetailPage() {
  const params = useParams();
  const id = params.id;
  const [p, setP] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    api.get(`/projects/${id}`).then((r) => setP(r.data)).catch(() => setErr("Project not found or no longer listed."));
  }, [id]);

  if (err) {
    return (
      <>
        <Navbar />
        <div className="pt-32 pb-20 max-w-3xl mx-auto px-5 text-center">
          <div className="text-2xl font-semibold mb-2">{err}</div>
          <Link href="/projects" className="text-violet-300 hover:text-violet-200">← Back to all projects</Link>
        </div>
        <Footer />
      </>
    );
  }
  if (!p) return (<><Navbar /><div className="pt-32 text-center text-white/45">Loading…</div></>);

  const color = domainColor(p.projectDomain);

  return (
    <>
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

        <div className="border-t border-white/10 pt-8 space-y-3">
          <Link href={`/buy/${p.id}`} className="btn btn-primary w-full justify-center" data-testid="detail-interested-cta">
            I'm interested in this project <ArrowRight size={16} />
          </Link>
          <Link href="/custom-build" className="block text-center text-white/55 hover:text-white text-sm py-2" data-testid="detail-build-cta">
            <Hammer size={14} className="inline mr-1" /> Need something different? Request a custom build →
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
