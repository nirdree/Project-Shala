"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/projects", label: "Projects" },
  { to: "/sell", label: "Sell" },
  { to: "/custom-build", label: "Custom Build" },
  { to: "/how-it-works", label: "How It Works" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-[rgba(5,7,15,0.85)] border-b border-white/10"
          : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link
          href="/"
          className="font-extrabold text-xl tracking-tight grad-text"
          data-testid="nav-logo"
        >
          ProjectShala
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              href={l.to}
              data-testid={`nav-${l.label
                .toLowerCase()
                .replace(/s/g, "-")}`}
              className={`px-4 py-2 text-sm rounded-full transition-colors duration-300 ${
                pathname.startsWith(l.to)
                  ? "text-white bg-white/5"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}

          {/* Highlight Button */}
          <Link
            href="/sell"
            className="btn btn-primary ml-3"
            data-testid="nav-list-cta"
          >
            List My Project
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center">
          <button
            className="text-white p-2"
            onClick={() => setOpen((prev) => !prev)}
            data-testid="nav-mobile-toggle"
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-[#05070f]/95 backdrop-blur-xl border-b border-white/10">
          <div className="px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                href={l.to}
                className="px-4 py-3 text-white/80 hover:text-white rounded-lg hover:bg-white/5"
              >
                {l.label}
              </Link>
            ))}

            {/* Mobile Highlight Button */}
            <Link
              href="/sell"
              className="btn btn-primary mt-3"
              data-testid="nav-mobile-list-cta"
            >
              List My Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}