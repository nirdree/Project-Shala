"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import AdminLayout, { StatusBadge } from "@/components/admin/AdminLayout";
import ProtectedAdmin from "@/components/admin/ProtectedAdmin";
import { api } from "@/lib/api";

export default function AdminSubmissions() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");
  useEffect(() => {
    api.get("/admin/submissions", { params: status ? { status } : {} }).then((r) => setItems(r.data.items || []));
  }, [status]);

  return (
    <ProtectedAdmin>
      <AdminLayout>
        <div data-testid="admin-submissions">
          <div className="flex items-end justify-between mb-7 flex-wrap gap-3">
            <h1 className="text-2xl md:text-3xl font-bold">Sell submissions</h1>
            <select className="ps-input max-w-[200px]" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All statuses</option>
              <option value="new">New</option>
              <option value="under_review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div className="glass overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-white/45">
                <tr className="border-b border-white/5">
                  <th className="px-4 py-3">Name</th><th className="px-4 py-3">Project</th><th className="px-4 py-3">College</th><th className="px-4 py-3">Domain</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th><th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-4 py-3 text-white/85">{i.firstName} {i.lastName}</td>
                    <td className="px-4 py-3 text-white/85">{i.projectName}</td>
                    <td className="px-4 py-3 text-white/55">{i.collegeName}</td>
                    <td className="px-4 py-3 text-white/55">{i.projectDomain}</td>
                    <td className="px-4 py-3"><StatusBadge status={i.status} /></td>
                    <td className="px-4 py-3 text-white/45 text-xs">{(i.createdAt || "").slice(0, 10)}</td>
                    <td className="px-4 py-3"><Link className="text-violet-300 hover:text-violet-200 text-xs" href={`/admin/submissions/${i.id}`}>View →</Link></td>
                  </tr>
                ))}
                {items.length === 0 && <tr><td colSpan="7" className="px-4 py-8 text-center text-white/45">No submissions.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </AdminLayout>
    </ProtectedAdmin>
  );
}
