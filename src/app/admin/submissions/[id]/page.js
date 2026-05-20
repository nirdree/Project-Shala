"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import AdminLayout, { StatusBadge } from "@/components/admin/AdminLayout";
import ProtectedAdmin from "@/components/admin/ProtectedAdmin";
import { api } from "@/lib/api";

export default function AdminSubmissionDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [s, setS] = useState(null);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("new");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get(`/admin/submissions/${id}`).then((r) => {
      setS(r.data); setNotes(r.data.adminNotes || ""); setStatus(r.data.status || "new");
    });
  }, [id]);

  const save = async () => {
    setSaving(true);
    await api.patch(`/admin/submissions/${id}`, { status, adminNotes: notes });
    setSaving(false);
  };

  const approveAndCreate = () => {
    if (!s) return;
    // Pass submission data via query params since Next.js has no router state
    const params = new URLSearchParams({ fromSubmission: JSON.stringify(s) });
    router.push(`/admin/projects/new?${params.toString()}`);
  };

  if (!s) return <ProtectedAdmin><AdminLayout><div className="text-white/45">Loading…</div></AdminLayout></ProtectedAdmin>;

  return (
    <ProtectedAdmin>
      <AdminLayout>
        <div data-testid="admin-submission-detail">
          <Link href="/admin/submissions" className="text-white/55 hover:text-white text-sm">← All submissions</Link>
          <h1 className="text-2xl md:text-3xl font-bold mt-3 mb-7">{s.projectName}</h1>
          <div className="grid lg:grid-cols-[1fr_320px] gap-6">
            <div className="space-y-4">
              <Box title="Student">
                <Row k="Name" v={`${s.firstName} ${s.lastName}`} />
                <Row k="Email" v={s.email} />
                <Row k="Contact" v={s.contactNumber} />
                <Row k="College" v={s.collegeName} />
                <Row k="Course" v={s.courseType} />
                <Row k="Branch" v={s.branch} />
                <Row k="Year" v={s.year} />
                <Row k="Division" v={s.division} />
              </Box>
              <Box title="Project">
                <Row k="Name" v={s.projectName} />
                <Row k="Domain" v={s.projectDomain} />
                <Row k="Type" v={s.projectType} />
                <Row k="Tech Stack" v={s.techStack} />
                <Row k="Description" v={s.projectDescription} />
                <Row k="Drive Link" v={<a href={s.driveLink} target="_blank" rel="noreferrer" className="text-violet-300 break-all">{s.driveLink}</a>} />
                <Row k="Notes" v={s.additionalNotes} />
              </Box>
            </div>
            <div className="glass p-5 space-y-4 h-fit">
              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Status</label>
                <select className="ps-input" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="new">New</option>
                  <option value="under_review">Under Review</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Admin notes</label>
                <textarea className="ps-input" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>
              <button onClick={save} disabled={saving} className="btn btn-ghost w-full justify-center">{saving ? "Saving…" : "Save"}</button>
              <button onClick={approveAndCreate} className="btn btn-primary w-full justify-center">Approve & create listing →</button>
            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedAdmin>
  );
}

function Box({ title, children }) {
  return (
    <div className="glass p-5">
      <div className="text-sm font-semibold mb-3">{title}</div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Row({ k, v }) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-3 text-sm py-1.5 border-b border-white/5 last:border-0">
      <div className="text-white/45 text-xs uppercase tracking-wider">{k}</div>
      <div className="text-white/85">{v || "—"}</div>
    </div>
  );
}
