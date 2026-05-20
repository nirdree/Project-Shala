'use client';
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import GlowBlobs from "@/components/site/GlowBlobs";
import { api } from "@/lib/api";
import { YEARS, COURSE_TYPES, BRANCHES, ALL_DOMAINS, PROJECT_TYPES, DOMAIN_GROUPS } from "@/lib/constants";

const INIT = {
  firstName: "", lastName: "", email: "", contactNumber: "",
  collegeName: "", courseType: "", branch: "", year: "", division: "N/A",
  projectName: "", projectDomain: "", projectType: "", techStack: "",
  projectDescription: "", driveLink: "", additionalNotes: "",
};

export default function SellPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [serverErr, setServerErr] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const setContact = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
    setForm((f) => ({ ...f, contactNumber: val }));
    setErrors((err) => ({ ...err, contactNumber: val.length === 10 ? undefined : "10 digits required" }));
  };

  const validStep1 = () => {
    const e = {};
    if (!form.firstName) e.firstName = "Required";
    if (!form.lastName) e.lastName = "Required";
    if (!/^[^@s]+@[^@s]+.[^@s]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.collegeName) e.collegeName = "Required";
    if (!form.courseType) e.courseType = "Required";
    if (!form.branch) e.branch = "Required";
    if (!form.year) e.year = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = {};
    if (!form.projectName) e.projectName = "Required";
    if (!form.projectDomain) e.projectDomain = "Required";
    if (!form.projectType) e.projectType = "Required";
    if (!form.driveLink.startsWith("https://drive.google.com")) e.driveLink = "Must be a Google Drive link";
    setErrors(e);
    if (Object.keys(e).length) return;
    try {
      await api.post("/sell-submission", form);
      setSubmitted(true);
    } catch (err) {
      setServerErr(err?.response?.data?.detail || "Submission failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="relative pt-28 pb-20 overflow-hidden">
        <GlowBlobs />
        <div className="relative max-w-2xl mx-auto px-5" data-testid="sell-page">
          <div className="text-center mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-emerald-400 mb-3">Earn from your hard work</div>
            <h1 className="text-3xl md:text-5xl font-bold">Sell your project</h1>
            <p className="text-white/55 mt-3">Submit once — our team reviews & lists it within 24–48 hours.</p>
          </div>

          {!submitted ? (
            <div className="glass p-6 md:p-8" data-testid="sell-form">
              <div className="flex items-center gap-2 mb-7">
                <div className={`h-1 flex-1 rounded-full ${step >= 1 ? "bg-gradient-to-r from-emerald-500 to-emerald-700" : "bg-white/10"}`} />
                <div className={`h-1 flex-1 rounded-full ${step >= 2 ? "bg-gradient-to-r from-emerald-500 to-emerald-700" : "bg-white/10"}`} />
                <span className="text-xs text-white/45 ml-2">Step {step} of 2</span>
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="s1" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }}>
                    <h2 className="text-lg font-semibold mb-5">Your details</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      <Field label="First name" v={form.firstName} on={set("firstName")} err={errors.firstName} tid="sell-firstName" />
                      <Field label="Last name" v={form.lastName} on={set("lastName")} err={errors.lastName} tid="sell-lastName" />
                      <Field label="Email" v={form.email} on={set("email")} err={errors.email} type="email" tid="sell-email" />
                      <Field label="WhatsApp (10 digits)" v={form.contactNumber} on={setContact} err={errors.contactNumber} tid="sell-contact" />
                      <Field label="College name" v={form.collegeName} on={set("collegeName")} err={errors.collegeName} className="md:col-span-2" tid="sell-college" />
                      <SelectField label="Course type" v={form.courseType} on={set("courseType")} err={errors.courseType} opts={COURSE_TYPES} tid="sell-course" />
                      <SelectField label="Branch" v={form.branch} on={set("branch")} err={errors.branch} opts={BRANCHES} tid="sell-branch" />
                      <SelectField label="Year of completion" v={form.year} on={set("year")} err={errors.year} opts={YEARS} tid="sell-year" />
                      <Field label="Division (A / B / N/A)" v={form.division} on={set("division")} tid="sell-division" />
                    </div>
                    <div className="mt-7 flex justify-end">
                      <button
                        type="button"
                        onClick={() => validStep1() && setStep(2)}
                        className="btn btn-sell"
                        data-testid="sell-next"
                      >Next <ArrowRight size={16} /></button>
                    </div>
                  </motion.div>
                )}
                {step === 2 && (
                  <motion.form key="s2" onSubmit={submit} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }}>
                    <h2 className="text-lg font-semibold mb-5">Your project</h2>
                    <div className="grid gap-4">
                      <Field label="Project name" v={form.projectName} on={set("projectName")} err={errors.projectName} tid="sell-projectName" />
                      <div className="grid md:grid-cols-2 gap-4">
                        <DomainSelect v={form.projectDomain} on={set("projectDomain")} err={errors.projectDomain} tid="sell-domain" />
                        <SelectField label="Project type" v={form.projectType} on={set("projectType")} err={errors.projectType} opts={PROJECT_TYPES} tid="sell-projectType" />
                      </div>
                      <Field label="Tech stack (comma separated)" v={form.techStack} on={set("techStack")} tid="sell-tech" />
                      <div>
                        <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Short description (max 500 chars)</label>
                        <textarea
                          className="ps-input"
                          maxLength={500}
                          value={form.projectDescription}
                          onChange={set("projectDescription")}
                          data-testid="sell-description"
                        />
                        <div className="text-right text-[11px] text-white/35 mt-1">{form.projectDescription.length}/500</div>
                      </div>
                      <Field label="Google Drive link" v={form.driveLink} on={set("driveLink")} err={errors.driveLink} placeholder="https://drive.google.com/…" tid="sell-drive" />
                      <div>
                        <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Additional notes (optional)</label>
                        <textarea className="ps-input" value={form.additionalNotes} onChange={set("additionalNotes")} data-testid="sell-notes" />
                      </div>
                    </div>
                    {serverErr && <div className="mt-4 text-rose-400 text-sm">{serverErr}</div>}
                    <div className="mt-7 flex justify-between">
                      <button type="button" onClick={() => setStep(1)} className="btn btn-ghost" data-testid="sell-back"><ArrowLeft size={16} /> Back</button>
                      <button type="submit" className="btn btn-sell" data-testid="sell-submit">Submit for review <ArrowRight size={16} /></button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass p-10 text-center" data-testid="sell-success">
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
                <Check size={28} />
              </div>
              <h2 className="text-2xl font-bold mb-2">Submitted!</h2>
              <p className="text-white/65">We'll review and contact you within 24–48 hours on the email & WhatsApp you provided.</p>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export function Field({ label, v, on, err, type = "text", className = "", placeholder, tid }) {
  return (
    <div className={className}>
      <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">{label}</label>
      <input type={type} className="ps-input" value={v} onChange={on} placeholder={placeholder} data-testid={tid} />
      {err && <div className="text-rose-400 text-xs mt-1">{err}</div>}
    </div>
  );
}

export function SelectField({ label, v, on, err, opts, tid }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">{label}</label>
      <select className="ps-input" value={v} onChange={on} data-testid={tid}>
        <option value="">Select…</option>
        {opts.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {err && <div className="text-rose-400 text-xs mt-1">{err}</div>}
    </div>
  );
}

export function DomainSelect({ v, on, err, tid }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Project domain</label>
      <select className="ps-input" value={v} onChange={on} data-testid={tid}>
        <option value="">Select…</option>
        {DOMAIN_GROUPS.map((g) => (
          <optgroup key={g.label} label={g.label}>
            {g.items.map((d) => <option key={d} value={d}>{d}</option>)}
          </optgroup>
        ))}
      </select>
      {err && <div className="text-rose-400 text-xs mt-1">{err}</div>}
    </div>
  );
}
