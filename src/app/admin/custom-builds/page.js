"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import AdminLayout, { StatusBadge } from "@/components/admin/AdminLayout";
import ProtectedAdmin from "@/components/admin/ProtectedAdmin";
import { api } from "@/lib/api";

export default function AdminCustomBuilds() {
  const [items, setItems] = useState([]);
  useEffect(() => { api.get("/admin/custom-builds").then((r) => setItems(r.data.items || [])); }, []);

  return (
    <ProtectedAdmin>
      <AdminLayout>
        <div data-testid="admin-custom-builds">
          <h1 className="text-2xl md:text-3xl font-bold mb-7">Custom build requests</h1>
          <div className="glass overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-white/45">
                <tr className="border-b border-white/5">
                  <th className="px-4 py-3">Name</th><th className="px-4 py-3">Domain</th><th className="px-4 py-3">Budget</th><th className="px-4 py-3">Deadline</th><th className="px-4 py-3">Status</th><th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((c) => (
                  <tr key={c.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-4 py-3 text-white/85">{c.firstName} {c.lastName}</td>
                    <td className="px-4 py-3 text-white/55">{c.projectDomain}</td>
                    <td className="px-4 py-3 text-white/55">{c.budgetRange || "—"}</td>
                    <td className="px-4 py-3 text-white/55">{c.deadline || "—"}</td>
                    <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                    <td className="px-4 py-3"><Link href={`/admin/custom-builds/${c.id}`} className="text-violet-300 text-xs">View →</Link></td>
                  </tr>
                ))}
                {items.length === 0 && <tr><td colSpan="6" className="px-4 py-8 text-center text-white/45">No requests.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </AdminLayout>
    </ProtectedAdmin>
  );
}
