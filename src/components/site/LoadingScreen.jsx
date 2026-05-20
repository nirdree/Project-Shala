"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    if (typeof window !== "undefined" && window.sessionStorage.getItem("ps_loader_done")) {
      setShow(false);
      return;
    }
    const t = setTimeout(() => {
      setShow(false);
      try { window.sessionStorage.setItem("ps_loader_done", "1"); } catch (e) { /* ignore */ }
    }, 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] bg-[#05070f] flex flex-col items-center justify-center"
          data-testid="loading-screen"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-extrabold grad-text tracking-tight"
          >
            ProjectShala
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-3 text-sm text-white/45"
          >
            India's final year project marketplace
          </motion.div>
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="h-full"
              style={{ background: "linear-gradient(90deg, #7c3aed, #2563eb)" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
