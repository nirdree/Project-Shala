"use client";

import { useState } from "react";

const WA_NUMBER = "919881474307";
const WA_BASE = `https://wa.me/${WA_NUMBER}`;

const initialForm = {
  name: "",
  college: "",
  branch: "CS",
  projectType: "Web App",
  deadline: "",
  description: "",
};

const branchOptions = ["CS", "IT", "ECE", "Mechanical", "MBA", "BCA", "MCA", "Other"];
const projectOptions = ["Web App", "Python", "ML/AI", "Data Science", ".NET", "Android", "Other"];

const buildWhatsAppText = (values) => {
  const lines = [
    "Hi, I need help with my college project.",
    `Name: ${values.name || "-"}`,
    `College: ${values.college || "-"}`,
    `Branch / Stream: ${values.branch}`,
    `Project type: ${values.projectType}`,
    `Deadline: ${values.deadline || "-"}`,
    `Brief description: ${values.description || "-"}`,
  ];
  return encodeURIComponent(lines.join("\n"));
};

export default function WhatsAppQuoteWidget() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);

  const handleDirectChat = () => {
    const message = encodeURIComponent("Hi, I need help with my college project");
    window.open(`${WA_BASE}?text=${message}`, "_blank");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = buildWhatsAppText(form);
    window.open(`${WA_BASE}?text=${text}`, "_blank");
    setShowForm(false);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  return (
    <>
      <style>{`
        @keyframes whatsapp-pulse {
          0%,100% { transform: scale(0.95); opacity: 0.72; }
          50% { transform: scale(1.12); opacity: 0.35; }
        }
        .wa-ring { position:absolute; inset:0; border-radius:50%; background:rgba(37,211,102,0.25); animation:whatsapp-pulse 1.8s ease-in-out infinite; }
        .wa-btn:hover { transform:translateY(-3px) !important; box-shadow:0 22px 48px rgba(37,211,102,0.4) !important; }
      `}</style>
      <div style={{
        position: "fixed",
        right: "18px",
        bottom: "18px",
        zIndex: 2147483647,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        pointerEvents: "auto",
      }}>
        <button
          type="button"
          className="wa-btn"
          onClick={handleDirectChat}
          aria-label="Chat on WhatsApp"
          style={{
            position: "relative",
            width: "62px",
            height: "62px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            border: "none",
            background: "radial-gradient(circle at top left, #25d366, #128c7e 72%)",
            color: "#fff",
            boxShadow: "0 18px 40px rgba(37,211,102,0.28)",
            cursor: "pointer",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            overflow: "hidden",
          }}
        >
          <span className="wa-ring" />
          <svg viewBox="0 0 24 24" width="26" height="28" fill="currentColor" aria-hidden="true">
            <path d="M20.52 3.48A11.91 11.91 0 0 0 12 0C5.37 0 0 5.37 0 12a11.8 11.8 0 0 0 1.7 6L0 24l6-1.67A11.92 11.92 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.24-6.21-3.48-8.52Zm-8.5 17.45a9.55 9.55 0 0 1-4.85-1.32l-.35-.21-3.7 1.03 0-3.6-.22-.36A9.47 9.47 0 1 1 12 21.93Zm5.1-6.85c-.22-.12-1.3-.65-1.5-.72-.2-.08-.34-.12-.48.12s-.55.72-.67.87c-.12.15-.24.17-.45.06a5.05 5.05 0 0 1-1.66-1.02 6.32 6.32 0 0 1-1.17-1.45c-.12-.2 0-.31.1-.42.1-.11.22-.27.33-.4.11-.13.15-.22.22-.36.07-.12.04-.27-.02-.38-.06-.11-.48-1.16-.66-1.6-.17-.42-.35-.36-.48-.36h-.41c-.12 0-.32.05-.49.24-.17.2-.66.64-.66 1.56 0 .92.68 1.81.77 1.93.1.12 1.34 2.05 3.24 2.87.45.19.8.3 1.07.38.45.12.86.1 1.18.06.36-.05 1.3-.53 1.48-1.04.18-.5.18-.93.12-1.02-.06-.08-.22-.12-.45-.23Z" />
          </svg>
        </button>

      </div>

      {showForm ? (
        <div className="whatsapp-modal-overlay" role="dialog" aria-modal="true">
          <div className="whatsapp-modal">
            <div className="whatsapp-modal-head">
              <div>
                <p className="whatsapp-modal-title">Get Instant Quote</p>
                <p className="whatsapp-modal-subtitle">Send your project details on WhatsApp</p>
              </div>
              <button
                type="button"
                className="whatsapp-close-btn"
                onClick={() => setShowForm(false)}
                aria-label="Close quote form"
              >
                ×
              </button>
            </div>
            <form className="whatsapp-form" onSubmit={handleSubmit}>
              <label className="whatsapp-field">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="ps-input"
                  placeholder="Your name"
                  required
                />
              </label>
              <label className="whatsapp-field">
                <span>College name</span>
                <input
                  type="text"
                  name="college"
                  value={form.college}
                  onChange={handleChange}
                  className="ps-input"
                  placeholder="Your college"
                  required
                />
              </label>
              <label className="whatsapp-field">
                <span>Branch / stream</span>
                <select name="branch" value={form.branch} onChange={handleChange} className="ps-input" required>
                  {branchOptions.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </label>
              <label className="whatsapp-field">
                <span>Project type</span>
                <select name="projectType" value={form.projectType} onChange={handleChange} className="ps-input" required>
                  {projectOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="whatsapp-field">
                <span>Deadline</span>
                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  className="ps-input"
                  required
                />
              </label>
              <label className="whatsapp-field">
                <span>Brief description</span>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="ps-input"
                  placeholder="Project details, features, university, etc."
                  required
                />
              </label>
              <button type="submit" className="btn btn-primary whatsapp-submit-btn">
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
