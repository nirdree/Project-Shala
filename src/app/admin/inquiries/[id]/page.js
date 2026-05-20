"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import AdminLayout from "@/components/admin/AdminLayout";
import ProtectedAdmin from "@/components/admin/ProtectedAdmin";
import { api } from "@/lib/api";

export default function AdminInquiryDetail() {
  const { id } = useParams();
  const [s, setS] = useState(null);
  const [status, setStatus] = useState("new");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    api.get(`/admin/inquiries/${id}`).then((r) => { setS(r.data); setStatus(r.data.status); setNotes(r.data.adminNotes || ""); });
  }, [id]);

  const save = async () => { await api.patch(`/admin/inquiries/${id}`, { status, adminNotes: notes }); };

  if (!s) return <ProtectedAdmin><AdminLayout><div className="text-white/45">Loading…</div></AdminLayout></ProtectedAdmin>;

  return (
    <ProtectedAdmin>
      <AdminLayout>
        <div data-testid="admin-inquiry-detail">
          <Link href="/admin/inquiries" className="text-white/55 hover:text-white text-sm">← All inquiries</Link>
          <h1 className="text-2xl md:text-3xl font-bold mt-3 mb-7">{s.firstName} {s.lastName} — {s.projectName}</h1>
          <div className="grid lg:grid-cols-[1fr_320px] gap-6">
            <div className="glass p-5 space-y-2">
              {Object.entries({
                Email: s.email, Contact: s.contactNumber, College: s.collegeName, Course: s.courseType,
                Branch: s.branch, "Year of study": s.yearOfStudy, "Why they need it": s.whyDoYouNeedIt,
                "When needed": s.whenNeededBy, "Modifications": s.modificationsNeeded,
              }).map(([k, v]) => (
                <div key={k} className="grid grid-cols-[140px_1fr] gap-3 text-sm py-1.5 border-b border-white/5 last:border-0">
                  <div className="text-white/45 text-xs uppercase tracking-wider">{k}</div>
                  <div className="text-white/85">{v || "—"}</div>
                </div>
              ))}
            </div>
            <div className="glass p-5 space-y-3 h-fit">
              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Status</label>
                <select className="ps-input" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Admin notes</label>
                <textarea className="ps-input" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>
              <button onClick={save} className="btn btn-primary w-full justify-center">Update</button>
            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedAdmin>
  );
}
