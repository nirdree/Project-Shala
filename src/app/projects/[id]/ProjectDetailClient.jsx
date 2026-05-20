'use client';

import Link from "next/link";
import { ArrowRight, Hammer } from "lucide-react";

export default function ProjectDetailClient({ projectId }) {
  return (
    <div className="border-t border-white/10 pt-8 space-y-3">
      <Link href={`/buy/${projectId}`} className="btn btn-primary w-full justify-center" data-testid="detail-interested-cta">
        I'm interested in this project <ArrowRight size={16} />
      </Link>
      <Link href="/custom-build" className="block text-center text-white/55 hover:text-white text-sm py-2" data-testid="detail-build-cta">
        <Hammer size={14} className="inline mr-1" /> Need something different? Request a custom build →
      </Link>
    </div>
  );
}
