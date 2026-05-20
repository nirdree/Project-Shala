'use client';
import React from "react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import GlowBlobs from "@/components/site/GlowBlobs";
import HowItWorksTabs from "@/components/site/HowItWorksTabs";
import FAQAccordion from "@/components/site/FAQAccordion";

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <div className="relative pt-28 pb-20 overflow-hidden">
        <GlowBlobs />
        <div className="relative max-w-5xl mx-auto px-5">
          <div className="text-center mb-12">
            <div className="text-xs uppercase tracking-[0.2em] text-violet-400 mb-3">How ProjectShala works</div>
            <h1 className="text-3xl md:text-5xl font-bold">Three ways to use ProjectShala</h1>
            <p className="text-white/55 mt-3 max-w-2xl mx-auto">Whether you're selling your project, buying one, or asking us to build a brand new one — here's how it works end to end.</p>
          </div>
          <HowItWorksTabs />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 pb-24">
        <div className="text-xs uppercase tracking-[0.2em] text-violet-400 mb-3">FAQ</div>
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Frequently asked</h2>
        <FAQAccordion />
      </div>
      <Footer />
    </>
  );
}
