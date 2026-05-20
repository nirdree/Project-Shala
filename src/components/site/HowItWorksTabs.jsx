"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardList, UploadCloud, ShieldCheck, Wallet, Search, MessageCircle, Sparkles, Hammer, Receipt } from "lucide-react";

const TABS = [
  {
    id: "sell",
    label: "Sell",
    color: "from-emerald-500 to-emerald-700",
    steps: [
      { icon: ClipboardList, t: "Fill the sell form", d: "Share project + student details in 2 quick sections." },
      { icon: UploadCloud, t: "Share your Drive link", d: "We just need a read-only folder with code, report and demo." },
      { icon: ShieldCheck, t: "Admin reviews", d: "Within 24–48 hours we verify and publish your listing." },
      { icon: Wallet, t: "Earn", d: "When a buyer is matched, we contact you and you get paid." },
    ],
  },
  {
    id: "buy",
    label: "Buy",
    color: "from-blue-500 to-violet-600",
    steps: [
      { icon: Search, t: "Browse projects", d: "Filter by course, branch, domain, year." },
      { icon: MessageCircle, t: "Send an inquiry", d: "Tell us why you need it and when." },
      { icon: ShieldCheck, t: "Admin verifies & connects", d: "We confirm the project is right for you." },
      { icon: Sparkles, t: "Receive everything", d: "Code, report, PPT, demo — and modifications if needed." },
    ],
  },
  {
    id: "build",
    label: "Custom Build",
    color: "from-amber-500 to-orange-600",
    steps: [
      { icon: ClipboardList, t: "Tell us your requirement", d: "Domain, features, timeline, budget." },
      { icon: Receipt, t: "Get a quote", d: "We respond with timeline and price within 24 hours." },
      { icon: Hammer, t: "We build it for you", d: "Software, hardware or research — by experienced devs." },
      { icon: Sparkles, t: "Delivered with full handover", d: "Code, report, viva prep — everything you need." },
    ],
  },
];

export default function HowItWorksTabs() {
  const [active, setActive] = useState("sell");
  const cur = TABS.find((t) => t.id === active);
  return (
    <div data-testid="how-tabs">
      <div className="flex items-center gap-2 p-1.5 rounded-full glass w-fit mx-auto mb-10">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors ${
              active === t.id ? "text-white" : "text-white/55 hover:text-white"
            }`}
            data-testid={`how-tab-${t.id}`}
          >
            {active === t.id && (
              <motion.span layoutId="howtab" className={`absolute inset-0 rounded-full bg-gradient-to-r ${t.color}`} />
            )}
            <span className="relative z-10">{t.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="absolute left-7 top-2 bottom-2 w-px bg-white/10" />
          <div className="space-y-7">
            {cur.steps.map((s, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br ${cur.color} text-white font-bold shadow-lg shadow-black/40`}>
                  <s.icon size={20} />
                </div>
                <div className="flex-1 pt-2">
                  <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Step {i + 1}</div>
                  <div className="text-white font-semibold text-lg">{s.t}</div>
                  <div className="text-white/55 text-sm mt-1">{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
