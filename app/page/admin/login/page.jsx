"use client";

import { useState } from "react";
import { Mail, Lock, Loader2, Eye, EyeOff } from "lucide-react";
import { supabase } from "../../../../lib/supabase";
import Image from "next/image";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState("login"); // "login" | "forgot"
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const switchMode = (next) => {
    setMode(next);
    setError("");
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const timeout = new Promise((_, reject) =>
        setTimeout(
          () =>
            reject(
              new Error(
                "No response from Supabase after 10s. Check that .env.local is loaded."
              )
            ),
          10000
        )
      );

      if (mode === "forgot") {
        const { error } = await Promise.race([
          supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/page/admin/reset-password`,
          }),
          timeout,
        ]);

        if (error) {
          setError(error.message);
        } else {
          setMessage("Check your email for a link to reset your password.");
        }
        setLoading(false);
        return;
      }

      const { data, error } = await Promise.race([
        supabase.auth.signInWithPassword({ email, password }),
        timeout,
      ]);

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      console.log("Signed in:", data.session?.user?.email);
      window.location.href = "/page/admin";
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <Image
            src="/images/MAXIN.png"
            alt="Maxin Logo"
            width={150}
            height={150}
            priority
            className="mx-auto block h-auto w-40 sm:w-48"
          />

          <p className="mt-1 text-sm text-slate-500">
            {mode === "login"
              ? "Sign in to manage quote requests"
              : "Enter your email and we'll send you a reset link"}
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Email
            </label>
            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-maxin-blue focus:ring-2 focus:ring-maxin-blue/20"
                placeholder="admin@example.com"
              />
            </div>
          </div>

          {mode === "login" && (
            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-10 text-sm outline-none focus:border-maxin-blue focus:ring-2 focus:ring-maxin-blue/20"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <div className="mt-2 text-right">
                <button
                  type="button"
                  onClick={() => switchMode("forgot")}
                  className="text-sm font-medium text-maxin-blue hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            </div>
          )}

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          {message && (
            <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-maxin-blue py-2.5 text-sm font-semibold text-white transition hover:bg-maxin-cyan disabled:opacity-60"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {mode === "login"
              ? loading
                ? "Signing in..."
                : "Sign in"
              : loading
              ? "Sending..."
              : "Send reset link"}
          </button>

          {mode === "forgot" && (
            <button
              type="button"
              onClick={() => switchMode("login")}
              className="w-full text-center text-sm font-medium text-slate-500 hover:text-slate-700"
            >
              Back to sign in
            </button>
          )}
        </div>
      </form>
    </div>
  );
}