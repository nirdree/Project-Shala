import Link from "next/link";
import Navbar from "@/components/site/NavbarServer";
import Footer from "@/components/site/Footer";

export const metadata = {
  title: "Page Not Found — 404",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        className="relative overflow-hidden flex items-center justify-center"
        style={{ minHeight: "calc(100vh - 72px - 200px)" }}
      >
        <div className="blob blob-1" aria-hidden />
        <div className="blob blob-2" aria-hidden />
        <div className="grid-overlay absolute inset-0 opacity-20 pointer-events-none" />

        <div className="relative z-10 text-center px-5 max-w-xl mx-auto py-16">
          <div
            className="font-extrabold grad-text select-none leading-none mb-6"
            style={{ fontSize: "clamp(80px, 18vw, 160px)" }}
            aria-hidden
          >
            404
          </div>

          <div className="inline-flex items-center gap-2 pill mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            Under development
          </div>

          <h1 className="text-2xl md:text-4xl font-bold mb-3">
            This page doesn't exist yet
          </h1>
          <p className="text-white/55 leading-relaxed mb-8">
            We're still building ProjectShala. This page might be coming soon — or the link you followed is broken.
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/" className="btn btn-primary">Go to homepage</Link>
            <Link href="/projects" className="btn btn-ghost">Browse projects</Link>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
