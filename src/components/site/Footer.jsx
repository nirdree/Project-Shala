import Link from "next/link";

const CATEGORY_LINKS = [
  { label: "Machine Learning Projects", href: "/projects/machine-learning-projects" },
  { label: "Web Development Projects", href: "/projects/web-development-projects" },
  { label: "IoT & Embedded Projects", href: "/projects/iot-embedded-projects" },
  { label: "Deep Learning Projects", href: "/projects/deep-learning-projects" },
  { label: "Full Stack Projects", href: "/projects/full-stack-projects" },
  { label: "Data Science Projects", href: "/projects/data-science-projects" },
  { label: "Mechanical Projects", href: "/projects/mechanical-projects" },
  { label: "MBA Projects", href: "/projects/mba-projects" },
  { label: "BCA Projects", href: "/projects/bca-projects" },
  { label: "MCA Projects", href: "/projects/mca-projects" },
  { label: "Diploma Projects", href: "/projects/diploma-projects" },
  { label: "Robotics Projects", href: "/projects/robotics-projects" },
  { label: "VLSI Projects", href: "/projects/vlsi-projects" },
  { label: "Blockchain Projects", href: "/projects/blockchain-projects" },
  { label: "Civil Engineering Projects", href: "/projects/civil-projects" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24 bg-[#06080f]" data-testid="site-footer">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="font-extrabold text-lg grad-text mb-2">ProjectShala</div>
          <p className="text-white/55 text-sm leading-relaxed">India's final year project marketplace — buy, sell & build.</p>
          <div className="flex gap-3 mt-4 text-white/65">
            <a href="#" aria-label="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                <path fill="currentColor" d="M12 0C5.37 0 0 5.373 0 12c0 5.304 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.084 1.84 1.238 1.84 1.238 1.07 1.835 2.805 1.305 3.49.998.108-.775.418-1.305.76-1.605-2.665-.304-5.466-1.334-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.654 1.653.243 2.874.12 3.176.77.84 1.234 1.91 1.234 3.22 0 4.606-2.804 5.624-5.476 5.92.43.37.823 1.1.823 2.22 0 1.605-.015 2.896-.015 3.286 0 .32.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                <path fill="currentColor" d="M4.98 3.5C4.98 5 3.65 6.26 2 6.26 0.35 6.26-1 5-1 3.5-1 2 0.35 .73 2 .73c1.65 0 2.98 1.27 2.98 2.77zM.02 8.5h3.96V24H.02V8.5zm7.2 0h3.8v2.14h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.66 4.78 6.12V24h-3.98v-7.38c0-1.76-.03-4.03-2.46-4.03-2.46 0-2.84 1.92-2.84 3.9V24H7.22V8.5z" />
              </svg>
            </a>
            <a href="mailto:admin@projectshala.in" aria-label="Email">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                <path fill="currentColor" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1 .9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-white/65 mb-3">Explore</div>
          <ul className="text-sm space-y-2 text-white/70">
            <li><Link href="/projects" className="hover:text-white">Browse projects</Link></li>
            <li><Link href="/how-it-works" className="hover:text-white">How it works</Link></li>
            <li><Link href="/custom-build" className="hover:text-white">Custom build</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-white/65 mb-3">For Students</div>
          <ul className="text-sm space-y-2 text-white/70">
            <li><Link href="/sell" className="hover:text-white">Sell your project</Link></li>
            <li><Link href="/projects" className="hover:text-white">Find a project</Link></li>
            <li><Link href="/custom-build" className="hover:text-white">Request a build</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-white/65 mb-3">Platform</div>
          <ul className="text-sm space-y-2 text-white/70">
            <li><Link href="/admin/login" className="hover:text-white">Admin</Link></li>
            <li><a href="mailto:admin@projectshala.in" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
      </div>

      {/* SEO category links — crawlable internal links for all 15 category pages */}
      <div className="border-t border-white/5 max-w-7xl mx-auto px-5 lg:px-8 py-8">
        <div className="text-xs uppercase tracking-wider text-white/40 mb-4">Browse by category</div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {CATEGORY_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="text-xs text-white/45 hover:text-white/70 transition-colors">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-white/5 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} ProjectShala — projectshala.in
      </div>
    </footer>
  );
}
