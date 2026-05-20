"use client";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedAdmin({ children }) {
  const { admin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (admin === false) router.replace("/admin/login");
  }, [admin, router]);

  if (admin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white/45 bg-[#05070f]">
        Checking session…
      </div>
    );
  }
  if (admin === false) return null;
  return children;
}
