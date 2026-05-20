"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import ProtectedAdmin from "@/components/admin/ProtectedAdmin";
import { api } from "@/lib/api";

const STATS = [
  { key: "listed", label: "Listed Projects" },
  { key: "pending", label: "Pending Submissions" },
  { key: "newInquiries", label: "New Inquiries" },
  { key: "openBuilds", label: "Open Custom Builds" },
  { key: "sold", label: "Projects Sold" },
];

export default function AdminDashboard() {
  const [s, setS] = useState({ listed: 0, pending: 0, newInquiries: 0, openBuilds: 0, sold: 0, recent: [] });
  useEffect(() => { api.get("/admin/stats").then((r) => setS(r.data)); }, []);

  return (
    <ProtectedAdmin>
      <AdminLayout>
        <div data-testid="admin-dashboard">
          <h1 className="text-2xl md:text-3xl font-bold mb-1">Dashboard</h1>
          <p className="text-white/55 text-sm mb-7">Quick overview of the marketplace.</p>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
            {STATS.map((st) => (
              <div key={st.key} className="glass p-5" data-testid={`stat-${st.key}`}>
                <div className="text-3xl font-extrabold grad-text">{s[st.key] || 0}</div>
                <div className="text-xs uppercase tracking-wider text-white/45 mt-1.5">{st.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            <Link href="/admin/projects/new" className="btn btn-primary">Add Project</Link>
            <Link href="/admin/submissions" className="btn btn-ghost">Review Submissions</Link>
            <Link href="/admin/inquiries" className="btn btn-ghost">View Inquiries</Link>
          </div>

          <div className="glass p-5">
            <div className="text-sm font-semibold mb-3">Recent activity</div>
            <div className="space-y-2.5">
              {(s.recent || []).slice(0, 12).map((r, i) => (
                <div key={i} className="flex items-center justify-between text-sm py-1.5 border-b border-white/5 last:border-0">
                  <div className="text-white/80">{r.label}</div>
                  <div className="text-white/40 text-xs">{(r.at || "").slice(0, 10)}</div>
                </div>
              ))}
              {(!s.recent || s.recent.length === 0) && <div className="text-white/40 text-sm">No activity yet.</div>}
            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedAdmin>
  );
}
