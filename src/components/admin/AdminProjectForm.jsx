"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import ProtectedAdmin from "@/components/admin/ProtectedAdmin";
import { api } from "@/lib/api";
import { YEARS, COURSE_TYPES, BRANCHES, PROJECT_TYPES, DOMAIN_GROUPS } from "@/lib/constants";

const EMPTY_PROJ = {
  year: "", collegeName: "", courseType: "", branch: "", division: "N/A", specialization: "",
  projectName: "", projectDomain: "", projectDescription: "", techStack: [], projectType: "",
  driveLink: "", localPath: "", students: [{ name: "", contactNumber: "", email: "" }],
  status: "pending",
};

export default function AdminProjectForm() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();
  const searchParams = useSearchParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(EMPTY_PROJ);
  const [techInput, setTechInput] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (isEdit) {
      api.get(`/admin/projects/${id}`).then((r) =>
        setForm({ ...EMPTY_PROJ, ...r.data, students: r.data.students?.length ? r.data.students : [{ name: "", contactNumber: "", email: "" }] })
      );
    } else {
      // fromSubmission passed as query param from submission detail page
      const raw = searchParams.get("fromSubmission");
      if (raw) {
        try {
          const s = JSON.parse(raw);
          setForm({
            year: s.year, collegeName: s.collegeName, courseType: s.courseType, branch: s.branch, division: s.division || "N/A",
            specialization: "", projectName: s.projectName, projectDomain: s.projectDomain,
            projectDescription: s.projectDescription || "",
            techStack: (s.techStack || "").split(",").map((x) => x.trim()).filter(Boolean),
            projectType: s.projectType, driveLink: s.driveLink || "", localPath: "",
            students: [{ name: `${s.firstName} ${s.lastName}`, contactNumber: s.contactNumber, email: s.email }],
            status: "pending",
          });
        } catch (e) { /* ignore */ }
      }
    }
  }, [id, isEdit, searchParams]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const addTech = () => {
    const t = techInput.trim();
    if (t && !form.techStack.includes(t)) set("techStack", [...form.techStack, t]);
    setTechInput("");
  };

  const save = async (statusOverride) => {
    setBusy(true);
    const payload = { ...form };
    if (statusOverride) payload.status = statusOverride;
    try {
      if (isEdit) await api.patch(`/admin/projects/${id}`, payload);
      else await api.post("/admin/projects", payload);
      router.push("/admin/projects");
    } catch (e) {
      window.alert("Save failed: " + (e?.response?.data?.detail || "error"));
    } finally { setBusy(false); }
  };

  const updateStudent = (i, k, v) => {
    const next = [...form.students];
    next[i] = { ...next[i], [k]: v };
    set("students", next);
  };

  return (
    <ProtectedAdmin>
      <AdminLayout>
        <div data-testid="admin-project-form">
          <Link href="/admin/projects" className="text-white/55 hover:text-white text-sm">← All projects</Link>
          <h1 className="text-2xl md:text-3xl font-bold mt-3 mb-7">{isEdit ? "Edit project" : "Add project"}</h1>

          <div className="glass p-6 space-y-7">
            <Section title="Classification">
              <div className="grid md:grid-cols-3 gap-4">
                <Sel label="Year" v={form.year} on={(v) => set("year", v)} opts={YEARS} />
                <Inp label="College" v={form.collegeName} on={(v) => set("collegeName", v)} />
                <Sel label="Course type" v={form.courseType} on={(v) => set("courseType", v)} opts={COURSE_TYPES} />
                <Sel label="Branch" v={form.branch} on={(v) => set("branch", v)} opts={BRANCHES} />
                <Inp label="Division" v={form.division} on={(v) => set("division", v)} />
                <Inp label="Specialization" v={form.specialization} on={(v) => set("specialization", v)} />
              </div>
            </Section>
            <Section title="Project (public)">
              <div className="grid md:grid-cols-2 gap-4">
                <Inp label="Project name" v={form.projectName} on={(v) => set("projectName", v)} />
                <div>
                  <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Domain</label>
                  <select className="ps-input" value={form.projectDomain} onChange={(e) => set("projectDomain", e.target.value)}>
                    <option value="">Select…</option>
                    {DOMAIN_GROUPS.map((g) => (
                      <optgroup key={g.label} label={g.label}>{g.items.map((d) => <option key={d} value={d}>{d}</option>)}</optgroup>
                    ))}
                  </select>
                </div>
                <Sel label="Project type" v={form.projectType} on={(v) => set("projectType", v)} opts={PROJECT_TYPES} />
                <Sel label="Status" v={form.status} on={(v) => set("status", v)} opts={["pending", "listed", "sold", "archived"]} />
              </div>
              <div className="mt-4">
                <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Description</label>
                <textarea className="ps-input" rows={4} value={form.projectDescription} onChange={(e) => set("projectDescription", e.target.value)} />
              </div>
              <div className="mt-4">
                <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Tech stack</label>
                <div className="flex gap-2 mb-2 flex-wrap">
                  {form.techStack.map((t, i) => (
                    <span key={i} className="pill flex items-center gap-1">
                      {t}<button onClick={() => set("techStack", form.techStack.filter((_, j) => j !== i))} className="text-white/45 hover:text-white">×</button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input className="ps-input" value={techInput} onChange={(e) => setTechInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTech(); } }} placeholder="Type + Enter" />
                  <button type="button" onClick={addTech} className="btn btn-ghost">Add</button>
                </div>
              </div>
            </Section>
            <Section title="Private">
              <div className="grid md:grid-cols-2 gap-4">
                <Inp label="Drive link" v={form.driveLink} on={(v) => set("driveLink", v)} />
                <Inp label="Local path" v={form.localPath} on={(v) => set("localPath", v)} />
              </div>
            </Section>
            <Section title="Students (group)">
              <div className="space-y-3">
                {form.students.map((st, i) => (
                  <div key={i} className="grid md:grid-cols-[1fr_1fr_1fr_auto] gap-2 items-end">
                    <Inp label="Name" v={st.name} on={(v) => updateStudent(i, "name", v)} />
                    <Inp label="Contact" v={st.contactNumber} on={(v) => updateStudent(i, "contactNumber", v)} />
                    <Inp label="Email" v={st.email} on={(v) => updateStudent(i, "email", v)} />
                    <button type="button" onClick={() => set("students", form.students.filter((_, j) => j !== i))} className="text-rose-400 hover:text-rose-300 text-sm pb-2">Remove</button>
                  </div>
                ))}
                {form.students.length < 5 && (
                  <button type="button" onClick={() => set("students", [...form.students, { name: "", contactNumber: "", email: "" }])} className="text-violet-300 text-sm hover:text-violet-200">+ Add another student</button>
                )}
              </div>
            </Section>
            <div className="flex gap-3 justify-end pt-2">
              <button disabled={busy} onClick={() => save("pending")} className="btn btn-ghost">Save draft</button>
              <button disabled={busy} onClick={() => save("listed")} className="btn btn-primary">Publish</button>
            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedAdmin>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-white/45 mb-3">{title}</div>
      {children}
    </div>
  );
}
function Inp({ label, v, on }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">{label}</label>
      <input className="ps-input" value={v || ""} onChange={(e) => on(e.target.value)} />
    </div>
  );
}
function Sel({ label, v, on, opts }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">{label}</label>
      <select className="ps-input" value={v || ""} onChange={(e) => on(e.target.value)}>
        <option value="">Select…</option>
        {opts.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
