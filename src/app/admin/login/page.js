"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminLogin() {
  const { admin, login, error } = useAuth();
  const [email, setEmail] = useState("admin@projectshala.in");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const nav = useRouter();

  useEffect(() => {
    if (admin) nav.replace("/admin/dashboard");
  }, [admin, nav]);

  // Still checking session
  if (admin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#05070f]">
        <div className="text-white/40 text-sm">Checking session…</div>
      </div>
    );
  }

  // Already logged in — redirect in progress
  if (admin) return null;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const ok = await login(email, password);
    setBusy(false);
    if (ok) nav.push("/admin/dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-5 bg-[#05070f] relative overflow-hidden"
      data-testid="admin-login-page"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-3xl font-extrabold grad-text mb-1">ProjectShala</div>
          <div className="text-white/45 text-sm">Admin portal</div>
        </div>

        {/* Card */}
        <div className="glass p-8">
          <h1 className="text-xl font-bold mb-6">Sign in</h1>
          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">
                Email
              </label>
              <input
                type="email"
                className="ps-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                data-testid="admin-login-email"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-white/45 mb-1.5 block">
                Password
              </label>
              <input
                type="password"
                className="ps-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                data-testid="admin-login-password"
              />
            </div>

            {error && (
              <div
                className="text-rose-400 text-sm bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3"
                data-testid="admin-login-error"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="btn btn-primary w-full justify-center mt-2"
              data-testid="admin-login-submit"
            >
              {busy ? "Signing in…" : "Login →"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
