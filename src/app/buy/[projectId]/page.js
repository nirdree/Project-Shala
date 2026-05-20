'use client';

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { api } from "@/lib/api";
import { COURSE_TYPES, BRANCHES, STUDY_YEARS, NEED_BY } from "@/lib/constants";
import { Field, SelectField } from "@/app/sell/page";

export default function BuyPage() {
  const params = useParams();
  const projectId = params.projectId;
  const [proj, setProj] = useState(null);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", contactNumber: "",
    collegeName: "", courseType: "", branch: "", yearOfStudy: "",
    whyDoYouNeedIt: "", whenNeededBy: "", modificationsNeeded: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [serverErr, setServerErr] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    api.get(`/projects/${projectId}`).then((r) => setProj(r.data)).catch(() => {});
  }, [projectId]);

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    ["firstName", "lastName", "email", "contactNumber", "collegeName", "courseType", "branch", "yearOfStudy", "whyDoYouNeedIt"].forEach((k) => { if (!form[k]) er[k] = "Required"; });
    if (form.contactNumber && !/^d{10}$/.test(form.contactNumber)) er.contactNumber = "10 digits required";
    setErrors(er);
    if (Object.keys(er).length) return;
    try {
      await api.post("/buy-inquiry", { ...form, projectId });
      setSubmitted(true);
    } catch (err) {
      setServerErr(err?.response?.data?.detail || "Failed to send");
    }
  };

  return (
    <>
      <Navbar />
      <div className="pt-28 pb-20 max-w-2xl mx-auto px-5" data-testid="buy-page">
        {proj && (
          <div className="glass p-5 mb-6">
            <div className="text-xs uppercase tracking-wider text-white/40 mb-1.5">You're interested in</div>
            <div className="text-lg font-semibold mb-1">{proj.projectName}</div>
            <span className="pill bg-gradient-to-r from-violet-600 to-blue-600 text-white border-0">{proj.projectDomain}</span>
          </div>
        )}

        {!submitted ? (
          <form onSubmit={submit} className="glass p-6 md:p-8 space-y-6" data-testid="buy-form">
            <h2 className="text-lg font-semibold">Your details</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="First name" v={form.firstName} on={set("firstName")} err={errors.firstName} tid="buy-firstName" />
              <Field label="Last name" v={form.lastName} on={set("lastName")} err={errors.lastName} tid="buy-lastName" />
              <Field label="Email" v={form.email} on={set("email")} err={errors.email} type="email" tid="buy-email" />
              <Field label="WhatsApp (10 digits)" v={form.contactNumber} on={set("contactNumber")} err={errors.contactNumber} tid="buy-contact" />
              <Field label="College" v={form.collegeName} on={set("collegeName")} err={errors.collegeName} className="md:col-span-2" tid="buy-college" />
              <SelectField label="Course type" v={form.courseType} on={set("courseType")} err={errors.courseType} opts={COURSE_TYPES} tid="buy-course" />
              <SelectField label="Branch" v={form.branch} on={set("branch")} err={errors.branch} opts={BRANCHES} tid="buy-branch" />
              <SelectField label="Current year of study" v={form.yearOfStudy} on={set("yearOfStudy")} err={errors.yearOfStudy} opts={STUDY_YEARS} tid="buy-yearOfStudy" />
            </div>

            <h2 className="text-lg font-semibold pt-2">Your requirement</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Why do you need this project?</label>
                <textarea className="ps-input" value={form.whyDoYouNeedIt} onChange={set("whyDoYouNeedIt")} data-testid="buy-why" />
                {errors.whyDoYouNeedIt && <div className="text-rose-400 text-xs mt-1">{errors.whyDoYouNeedIt}</div>}
              </div>
              <SelectField label="When do you need it?" v={form.whenNeededBy} on={set("whenNeededBy")} opts={NEED_BY} tid="buy-when" />
              <div>
                <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">Any modifications needed? (optional)</label>
                <textarea className="ps-input" value={form.modificationsNeeded} onChange={set("modificationsNeeded")} data-testid="buy-mods" />
              </div>
            </div>

            {serverErr && <div className="text-rose-400 text-sm">{serverErr}</div>}
            <button type="submit" className="btn btn-primary w-full justify-center" data-testid="buy-submit">
              Send my interest <ArrowRight size={16} />
            </button>
          </form>
        ) : (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass p-10 text-center" data-testid="buy-success">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center">
              <Check size={28} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Sent!</h2>
            <p className="text-white/65 mb-5">Our team will contact you within 24 hours.</p>
            <Link href="/projects" className="text-violet-300 hover:text-violet-200 text-sm">← Back to projects</Link>
          </motion.div>
        )}
      </div>
      <Footer />
    </>
  );
}
