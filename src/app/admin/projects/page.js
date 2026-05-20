"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import AdminLayout, { StatusBadge } from "@/components/admin/AdminLayout";
import ProtectedAdmin from "@/components/admin/ProtectedAdmin";
import { api } from "@/lib/api";

export default function AdminProjects() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ status: "", domain: "", courseType: "" });

  const load = () => api.get("/admin/projects", { params: Object.fromEntries(Object.entries(filters).filter(([, v]) => v)) }).then((r) => setItems(r.data.items || []));
  useEffect(() => { load(); }, [filters]); // eslint-disable-line

  const remove = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    await api.delete(`/admin/projects/${id}`);
    load();
  };
  const mark = async (id, status) => {
    await api.patch(`/admin/projects/${id}`, { status });
    load();
  };

  return (
    <ProtectedAdmin>
      <AdminLayout>
        <div data-testid="admin-projects">
          <div className="flex items-end justify-between mb-7 flex-wrap gap-3">
            <h1 className="text-2xl md:text-3xl font-bold">Projects</h1>
            <Link href="/admin/projects/new" className="btn btn-primary"><Plus size={14} /> Add manually</Link>
          </div>
          <div className="flex gap-3 mb-5 flex-wrap">
            <select className="ps-input max-w-[200px]" value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}>
              <option value="">All statuses</option>
              <option value="pending">Pending</option>
              <option value="listed">Listed</option>
              <option value="sold">Sold</option>
              <option value="archived">Archived</option>
            </select>
          </div>
          <div className="glass overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-white/45">
                <tr className="border-b border-white/5">
                  <th className="px-4 py-3">Project</th><th className="px-4 py-3">Domain</th><th className="px-4 py-3">College</th><th className="px-4 py-3">Year</th><th className="px-4 py-3">Status</th><th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((p) => (
                  <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-4 py-3 text-white/85">{p.projectName}</td>
                    <td className="px-4 py-3 text-white/55 text-xs">{p.projectDomain}</td>
                    <td className="px-4 py-3 text-white/55">{p.collegeName}</td>
                    <td className="px-4 py-3 text-white/55">{p.year}</td>
                    <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                    <td className="px-4 py-3 flex gap-3 text-xs">
                      <Link href={`/admin/projects/${p.id}/edit`} className="text-violet-300 hover:text-violet-200">Edit</Link>
                      {p.status !== "sold" && <button onClick={() => mark(p.id, "sold")} className="text-emerald-300 hover:text-emerald-200">Mark sold</button>}
                      {p.status !== "archived" && <button onClick={() => mark(p.id, "archived")} className="text-white/55 hover:text-white">Archive</button>}
                      <button onClick={() => remove(p.id)} className="text-rose-400 hover:text-rose-300"><Trash2 size={12} className="inline" /> Delete</button>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && <tr><td colSpan="6" className="px-4 py-8 text-center text-white/45">No projects.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </AdminLayout>
    </ProtectedAdmin>
  );
}
