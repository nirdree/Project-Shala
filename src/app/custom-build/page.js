'use client';

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import GlowBlobs from "@/components/site/GlowBlobs";
import { api } from "@/lib/api";
import { COURSE_TYPES, BRANCHES, STUDY_YEARS, ALL_DOMAINS, PROJECT_TYPES, BUDGET_RANGES, DOMAIN_GROUPS } from "@/lib/constants";
import { Field, SelectField, DomainSelect } from "@/app/sell/page";

export default function CustomBuildPage() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", contactNumber: "",
    collegeName: "", courseType: "", branch: "", yearOfStudy: "", division: "N/A",
    projectDomain: "", projectType: "", projectTitle: "", requirements: "",
    techPreferences: "", deadline: "", budgetRange: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [serverErr, setServerErr] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    ["firstName", "lastName", "email", "contactNumber", "collegeName", "courseType", "branch", "yearOfStudy", "projectDomain", "projectType", "requirements"].forEach((k) => { if (!form[k]) er[k] = "Required"; });
    if (form.contactNumber && !/^d{10}$/.test(form.contactNumber)) er.contactNumber = "10 digits required";
    setErrors(er);
    if (Object.keys(er).length) return;
    try {
      await api.post("/custom-build", form);
      setSubmitted(true);
    } catch (err) {
      setServerErr(err?.response?.data?.detail || "Failed to send");
    }
  };

  return (
    <>
      <Navbar />
      <div className="relative pt-28 pb-20 overflow-hidden">
        <GlowBlobs />
        <div className="relative max-w-3xl mx-auto px-5" data-testid="custom-build-page">
          <div className="text-center mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">Built by our team</div>
            <h1 className="text-3xl md:text-5xl font-bold">Request a <span className="grad-text-amber">custom build</span></h1>
            <p className="text-white/55 mt-3">Tell us what you need. We respond with a quote within 24 hours.</p>
          </div>

          {/* Capability pills */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
            {DOMAIN_GROUPS.flatMap((g) => g.items).slice(0, 14).map((d) => (
              <span key={d} className="pill whitespace-nowrap">{d}</span>
            ))}
          </div>

          {!submitted ? (
            <form onSubmit={submit} className="glass p-6 md:p-8 space-y-7" data-testid="cb-form">
              <div>
                <h2 className="text-lg font-semibold mb-5">Your details</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="First name" v={form.firstName} on={set("firstName")} err={errors.firstName} tid="cb-firstName" />
                  <Field label="Last name" v={form.lastName} on={set("lastName")} err={errors.lastName} tid="cb-lastName" />
                  <Field label="Email" v={form.email} on={set("email")} err={errors.email} type="email" tid="cb-email" />
                  <Field label="WhatsApp (10 digits)" v={form.contactNumber} on={set("contactNumber")} err={errors.contactNumber} tid="cb-contact" />
                  <Field label="College" v={form.collegeName} on={set("collegeName")} err={errors.collegeName} className="md:col-span-2" tid="cb-college" />
                  <SelectField label="Course type" v={form.courseType} on={set("courseType")} err={errors.courseType} opts={COURSE_TYPES} tid="cb-course" />
                  <SelectField label="Branch" v={form.branch} on={set("branch")} err={errors.branch} opts={BRANCHES} tid="cb-branch" />
                  <SelectField label="Year of study" v={form.yearOfStudy} on={set("yearOfStudy")} err={errors.yearOfStudy} opts={STUDY_YEARS} tid="cb-yearOfStudy" />
                  <Field label="Division" v={form.division} on={set("division")} tid="cb-division" />
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold mb-5">Project requirements</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <DomainSelect v={form.projectDomain} on={set("projectDomain")} err={errors.projectDomain} tid="cb-domain" />
                  <SelectField label="Project type" v={form.projectType} on={set("projectType")} err={errors.projectType} opts={PROJECT_TYPES} tid="cb-projectType" />
                  <Field label="Suggested title (optional)" v={form.projectTitle} on={set("projectTitle")} className="md:col-span-2" tid="cb-title" />
                </div>
                <div className="mt-4">
                  <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Detailed requirements</label>
                  <textarea
                    className="ps-input"
                    rows={6}
                    placeholder="Describe what your project should do, features, modules, datasets…"
                    value={form.requirements}
                    onChange={set("requirements")}
                    data-testid="cb-requirements"
                  />
                  {errors.requirements && <div className="text-rose-400 text-xs mt-1">{errors.requirements}</div>}
                </div>
                <div className="grid md:grid-cols-3 gap-4 mt-4">
                  <Field label="Tech preferences" v={form.techPreferences} on={set("techPreferences")} tid="cb-tech" />
                  <Field label="Deadline" v={form.deadline} on={set("deadline")} placeholder="e.g. Apr 15, 2026" tid="cb-deadline" />
                  <SelectField label="Budget range" v={form.budgetRange} on={set("budgetRange")} opts={BUDGET_RANGES} tid="cb-budget" />
                </div>
              </div>

              {serverErr && <div className="text-rose-400 text-sm">{serverErr}</div>}
              <button type="submit" className="btn btn-build w-full justify-center" data-testid="cb-submit">
                Request quote <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass p-10 text-center" data-testid="cb-success">
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Check size={28} />
              </div>
              <h2 className="text-2xl font-bold mb-2">Request received!</h2>
              <p className="text-white/65">Our team will reach out within 24 hours with a quote and timeline.</p>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
