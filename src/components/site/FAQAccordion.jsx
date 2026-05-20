"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { q: "Is student contact info shared publicly?", a: "Never. Contact details are only visible to the ProjectShala admin team. Buyers go through us and we connect both parties manually." },
  { q: "How does admin verify submitted projects?", a: "Our team reviews every Google Drive folder for code quality, documentation, and originality before the project goes live." },
  { q: "How long does listing take?", a: "Typically 24–48 hours from submission. We email/WhatsApp you the moment your listing is live." },
  { q: "Can I sell a group project?", a: "Yes — you can add up to 5 students per listing. The earnings split is up to your team." },
  { q: "What should my Google Drive folder contain?", a: "Source code, project report, presentation, demo video (if any), datasets, and a README. The more complete the folder, the faster we approve." },
  { q: "How is payment handled for custom builds?", a: "After we quote, we take 50% upfront and 50% on delivery via UPI / bank transfer. Everything is invoiced." },
  { q: "Can I request modifications to a bought project?", a: "Absolutely — when you fill the buy inquiry, mention what changes you need. We coordinate that with the seller or our build team." },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3" data-testid="faq-accordion">
      {FAQS.map((f, i) => (
        <div key={i} className="glass overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            className="w-full flex items-center justify-between px-5 py-4 text-left text-white font-medium hover:bg-white/5"
            data-testid={`faq-toggle-${i}`}
          >
            <span>{f.q}</span>
            <motion.span animate={{ rotate: open === i ? 180 : 0 }}>
              <ChevronDown size={18} className="text-white/50" />
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5 text-white/65 text-sm leading-relaxed">{f.a}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
