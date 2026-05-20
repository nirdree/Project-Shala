"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Inbox, Folder, MessageSquare, Hammer, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const NAV = [
  { to: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/submissions", icon: Inbox, label: "Submissions" },
  { to: "/admin/projects", icon: Folder, label: "Projects" },
  { to: "/admin/inquiries", icon: MessageSquare, label: "Inquiries" },
  { to: "/admin/custom-builds", icon: Hammer, label: "Custom Builds" },
];

export default function AdminLayout({ children }) {
  const { logout } = useAuth();
  const nav = useRouter();
  const pathname = usePathname();

  const doLogout = async () => {
    await logout();
    nav.push("/admin/login");
  };

  return (
    <div className="min-h-screen flex bg-[#05070f]" data-testid="admin-layout">
      <aside className="w-60 border-r border-white/10 p-5 hidden md:flex flex-col gap-1 fixed inset-y-0 left-0 bg-[#06080f]/80 backdrop-blur">
        <Link href="/admin/dashboard" className="font-extrabold text-lg grad-text mb-7 tracking-tight">ProjectShala</Link>
        {NAV.map((n) => {
          const isActive = pathname === n.to || pathname.startsWith(n.to + "/");
          return (
            <Link
              key={n.to}
              href={n.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${isActive ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"}`}
              data-testid={`admin-nav-${n.label.toLowerCase().replace(/s/g, "-")}`}
            >
              <n.icon size={16} /> {n.label}
            </Link>
          );
        })}
        <button onClick={doLogout} className="mt-auto flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/65 hover:bg-white/5 hover:text-white" data-testid="admin-logout">
          <LogOut size={16} /> Logout
        </button>
      </aside>
      <main className="flex-1 md:ml-60 p-5 md:p-8">
        <div className="md:hidden mb-5 flex items-center justify-between">
          <Link href="/admin/dashboard" className="font-extrabold grad-text">ProjectShala</Link>
          <button onClick={doLogout} className="text-sm text-white/65"><LogOut size={16} className="inline" /> Logout</button>
        </div>
        <div className="md:hidden flex gap-2 overflow-x-auto pb-3 mb-5 -mx-5 px-5">
          {NAV.map((n) => {
            const isActive = pathname === n.to || pathname.startsWith(n.to + "/");
            return (
              <Link key={n.to} href={n.to} className={`pill whitespace-nowrap ${isActive ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white border-0" : ""}`}>{n.label}</Link>
            );
          })}
        </div>
        {children}
      </main>
    </div>
  );
}

export function StatusBadge({ status }) {
  const map = {
    new: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    under_review: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    approved: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    rejected: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    pending: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    listed: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    sold: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    archived: "bg-white/10 text-white/55 border-white/20",
    contacted: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    closed: "bg-white/10 text-white/55 border-white/20",
    quoted: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    in_progress: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    delivered: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    cancelled: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  };
  return <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md border ${map[status] || "bg-white/5 text-white/55 border-white/10"}`}>{(status || "").replace("_", " ")}</span>;
}
