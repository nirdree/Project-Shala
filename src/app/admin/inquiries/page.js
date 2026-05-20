"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import AdminLayout, { StatusBadge } from "@/components/admin/AdminLayout";
import ProtectedAdmin from "@/components/admin/ProtectedAdmin";
import { api } from "@/lib/api";

export default function AdminInquiries() {
  const [items, setItems] = useState([]);
  useEffect(() => { api.get("/admin/inquiries").then((r) => setItems(r.data.items || [])); }, []);

  return (
    <ProtectedAdmin>
      <AdminLayout>
        <div data-testid="admin-inquiries">
          <h1 className="text-2xl md:text-3xl font-bold mb-7">Buy inquiries</h1>
          <div className="glass overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-white/45">
                <tr className="border-b border-white/5">
                  <th className="px-4 py-3">Buyer</th><th className="px-4 py-3">Project</th><th className="px-4 py-3">College</th><th className="px-4 py-3">Contact</th><th className="px-4 py-3">Status</th><th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-4 py-3 text-white/85">{i.firstName} {i.lastName}</td>
                    <td className="px-4 py-3 text-white/85">{i.projectName}</td>
                    <td className="px-4 py-3 text-white/55">{i.collegeName}</td>
                    <td className="px-4 py-3 text-white/55">{i.contactNumber}</td>
                    <td className="px-4 py-3"><StatusBadge status={i.status} /></td>
                    <td className="px-4 py-3"><Link href={`/admin/inquiries/${i.id}`} className="text-violet-300 text-xs">View →</Link></td>
                  </tr>
                ))}
                {items.length === 0 && <tr><td colSpan="6" className="px-4 py-8 text-center text-white/45">No inquiries.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </AdminLayout>
    </ProtectedAdmin>
  );
}
