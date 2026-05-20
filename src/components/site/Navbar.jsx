"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/projects", label: "Browse" },
  { to: "/sell", label: "Sell" },
  { to: "/custom-build", label: "Custom Build" },
  { to: "/how-it-works", label: "How It Works" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all ${
        scrolled ? "backdrop-blur-xl bg-[rgba(5,7,15,0.85)] border-b border-white/10" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-extrabold text-xl tracking-tight grad-text" data-testid="nav-logo">
          ProjectShala
        </Link>
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              href={l.to}
              data-testid={`nav-${l.label.toLowerCase().replace(/s/g, "-")}`}
              className={`px-4 py-2 text-sm rounded-full transition-colors ${
                pathname.startsWith(l.to) ? "text-white bg-white/5" : "text-white/60 hover:text-white"
              }`}
              aria-current={pathname.startsWith(l.to) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/sell" className="btn btn-primary hidden lg:inline-flex" data-testid="nav-list-cta">
            List My Project
          </Link>
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setOpen((v) => !v)}
            data-testid="nav-mobile-toggle"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-navigation" className="lg:hidden absolute top-16 left-0 right-0 bg-[#05070f]/95 backdrop-blur-xl border-b border-white/10">
          <div className="px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.to} href={l.to} className="px-4 py-3 text-white/80 hover:text-white rounded-lg hover:bg-white/5">
                {l.label}
              </Link>
            ))}
            <Link href="/sell" className="btn btn-primary mt-3" data-testid="nav-mobile-list-cta">
              List My Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
