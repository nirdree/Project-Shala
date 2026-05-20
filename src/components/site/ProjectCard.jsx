
import Link from "next/link";
import { domainColor } from "@/lib/constants";

export default function ProjectCard({ p }) {
  const color = domainColor(p.projectDomain);
  return (
    <div className="glass glass-hover p-5 flex flex-col gap-3" data-testid={`project-card-${p.id}`}>
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`pill bg-gradient-to-r ${color} text-white border-0`}>{p.projectDomain}</span>
        <span className="pill">{p.projectType}</span>
      </div>
      <Link href={`/projects/${p.id}`} className="block">
        <h3 className="text-[17px] font-semibold text-white leading-snug line-clamp-2 min-h-[44px] hover:text-violet-300 transition">
          {p.projectName}
        </h3>
      </Link>
      <div className="text-xs text-white/60 leading-relaxed">
        {p.collegeName} · {p.branch}
        <br />
        {p.courseType} · {p.year}
      </div>
      {p.techStack?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {p.techStack.slice(0, 3).map((t, i) => (
            <span key={i} className="text-[11px] px-2 py-1 rounded-md bg-white/5 text-white/65 border border-white/5">{t}</span>
          ))}
          {p.techStack.length > 3 && (
            <span className="text-[11px] px-2 py-1 rounded-md text-white/45">+{p.techStack.length - 3}</span>
          )}
        </div>
      )}
      <Link
        href={`/buy/${p.id}`}
        data-testid={`project-interested-${p.id}`}
        className="mt-2 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full border border-white/15 text-sm text-white/85 hover:bg-gradient-to-r hover:from-violet-600 hover:to-blue-600 hover:border-transparent transition-all"
      >
        I'm interested
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" className="inline" aria-hidden>
          <path fill="currentColor" d="M10 17l5-5-5-5v10z" />
        </svg>
      </Link>
    </div>
  );
}
