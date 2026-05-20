import Link from "next/link";

const links = [
  { to: "/projects", label: "Browse" },
  { to: "/sell", label: "Sell" },
  { to: "/custom-build", label: "Custom Build" },
  { to: "/how-it-works", label: "How It Works" },
];

export default function NavbarServer() {
  return (
    <header data-testid="site-navbar" className="fixed top-0 left-0 right-0 z-40">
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
              className={`px-4 py-2 text-sm rounded-full transition-colors text-white/60 hover:text-white`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/sell" className="btn btn-primary hidden lg:inline-flex" data-testid="nav-list-cta">
            List My Project
          </Link>
        </div>
      </div>
    </header>
  );
}
