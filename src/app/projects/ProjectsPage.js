'use client';
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, X, SlidersHorizontal } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import ProjectCard from "@/components/site/ProjectCard";
import { api } from "@/lib/api";
import { YEARS, COURSE_TYPES, BRANCHES, ALL_DOMAINS, PROJECT_TYPES } from "@/lib/constants";
import { staggerContainer } from "@/lib/motion";

const PAGE_SIZE = 12;

export default function ProjectsPage() {
  const sp = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({ items: [], total: 0 });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filters = useMemo(() => ({
    search: sp.get("search") || "",
    year: sp.get("year") || "",
    courseType: sp.get("courseType") || "",
    branch: sp.get("branch") || "",
    domain: sp.get("domain") || "",
    projectType: sp.get("projectType") || "All",
    sort: sp.get("sort") || "newest",
    page: parseInt(sp.get("page") || "1", 10),
  }), [sp]);

  useEffect(() => {
    setLoading(true);
    api.get("/projects", { params: { ...filters, limit: PAGE_SIZE } })
      .then((r) => setData(r.data))
      .finally(() => setLoading(false));
  }, [filters]);

  const update = (k, v) => {
    const next = new URLSearchParams(sp.toString());
    if (!v || v === "All") next.delete(k);
    else next.set(k, v);
    if (k !== "page") next.delete("page");
    router.push(`/projects?${next.toString()}`);
  };

  const clearAll = () => router.push("/projects");

  const totalPages = Math.max(1, Math.ceil(data.total / PAGE_SIZE));
  const appliedCount = ["search", "year", "courseType", "branch", "domain", "projectType"].filter((k) => sp.get(k) && sp.get(k) !== "All").length;

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 max-w-7xl mx-auto px-5 lg:px-8" data-testid="projects-page">
        <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold">Browse <span className="grad-text">Projects</span></h1>
            <p className="text-white/55 mt-2 text-sm">{data.total} project{data.total === 1 ? "" : "s"} found</p>
          </div>
          <button
            className="lg:hidden btn btn-ghost"
            onClick={() => setShowMobileFilters(true)}
            data-testid="filters-mobile-toggle"
          >
            <SlidersHorizontal size={16} /> Filters {appliedCount > 0 && <span className="ml-1 px-2 py-0.5 rounded-full bg-violet-500 text-xs">{appliedCount}</span>}
          </button>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          <aside className={`${showMobileFilters ? "fixed inset-0 z-50 bg-[#05070f] p-5 overflow-y-auto" : "hidden"} lg:block lg:static lg:p-0`} data-testid="filters-sidebar">
            <div className="lg:sticky lg:top-24 space-y-5">
              <div className="flex items-center justify-between lg:hidden">
                <div className="text-lg font-semibold">Filters</div>
                <button onClick={() => setShowMobileFilters(false)} className="p-2"><X size={20} /></button>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-2 block">Search</label>
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/35" />
                  <input
                    className="ps-input pl-9"
                    placeholder="Project name…"
                    value={filters.search}
                    onChange={(e) => update("search", e.target.value)}
                    data-testid="filter-search"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-2 block">Year</label>
                <select className="ps-input" value={filters.year} onChange={(e) => update("year", e.target.value)} data-testid="filter-year">
                  <option value="">All years</option>
                  {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-2 block">Course Type</label>
                <select className="ps-input" value={filters.courseType} onChange={(e) => update("courseType", e.target.value)} data-testid="filter-course">
                  <option value="">All courses</option>
                  {COURSE_TYPES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-2 block">Branch</label>
                <select className="ps-input" value={filters.branch} onChange={(e) => update("branch", e.target.value)} data-testid="filter-branch">
                  <option value="">All branches</option>
                  {BRANCHES.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-2 block">Domain</label>
                <select className="ps-input" value={filters.domain} onChange={(e) => update("domain", e.target.value)} data-testid="filter-domain">
                  <option value="">All domains</option>
                  {ALL_DOMAINS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-2 block">Project Type</label>
                <select className="ps-input" value={filters.projectType} onChange={(e) => update("projectType", e.target.value)} data-testid="filter-type">
                  <option value="All">All</option>
                  {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-2 block">Sort</label>
                <select className="ps-input" value={filters.sort} onChange={(e) => update("sort", e.target.value)} data-testid="filter-sort">
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="az">A–Z</option>
                  <option value="za">Z–A</option>
                </select>
              </div>

              <button onClick={clearAll} className="text-xs text-white/55 hover:text-white" data-testid="filter-clear">Clear all filters</button>
            </div>
          </aside>

          <div>
            {loading ? (
              <div className="text-white/45 py-20 text-center">Loading projects…</div>
            ) : data.items.length === 0 ? (
              <div className="glass p-12 text-center">
                <div className="text-2xl mb-2">No projects match your filters.</div>
                <p className="text-white/55 mb-5">Don't worry — we can build one for you.</p>
                <Link href="/custom-build" className="btn btn-build" data-testid="empty-build-cta">Request a custom build</Link>
              </div>
            ) : (
              <>
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={staggerContainer}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
                >
                  {data.items.map((p) => <ProjectCard key={p.id} p={p} />)}
                </motion.div>

                {totalPages > 1 && (
                  <div className="flex justify-center gap-2 mt-10" data-testid="pagination">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                      <button
                        key={n}
                        onClick={() => update("page", String(n))}
                        className={`w-9 h-9 rounded-full text-sm ${filters.page === n ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white" : "border border-white/10 text-white/65 hover:bg-white/5"}`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
