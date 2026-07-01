"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { authApi, ApiError, USE_MOCKS } from "@/lib/api";
import { images, img } from "@/lib/images";
import Logo from "@/components/Logo";
import { ArrowRight, Lock, User, Loader2, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      await authApi.login({ username, password });
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.status === 401 ? "Invalid username or password" : `Login failed: ${err.message}`);
      } else {
        setError("Unable to reach the server. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const quickLogin = (user: "admin" | "staff") => {
    setUsername(user);
    setPassword(user === "admin" ? "Admin@123" : "Staff@123");
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Cinematic panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <Image src={img(images.heroAlt, 1600, 76)} alt="" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-tr from-ink-950 via-ink-950/70 to-brand-900/30" />
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Logo />
          <div>
            <h2 className="max-w-md font-display text-4xl font-semibold leading-tight text-white">
              Your entire stockroom, under one calm, confident view.
            </h2>
            <p className="mt-4 max-w-sm text-slate-300">
              Sign in to the command center and let StockPilot handle the numbers.
            </p>
          </div>
          <p className="text-sm text-slate-400">Trusted by operators who refuse to fly blind.</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="relative flex items-center justify-center px-6 py-12">
        <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="relative w-full max-w-sm">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>

          <div className="lg:hidden">
            <Logo />
          </div>

          <h1 className="mt-6 font-display text-3xl font-semibold text-white">Welcome back</h1>
          <p className="mt-2 text-slate-400">Sign in to your command center.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && (
              <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Username</label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoComplete="username"
                  placeholder="admin"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-white placeholder-slate-500 outline-none transition-colors focus:border-brand-500/60 focus:bg-white/[0.07]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-white placeholder-slate-500 outline-none transition-colors focus:border-brand-500/60 focus:bg-white/[0.07]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 font-semibold text-ink-950 transition-transform hover:scale-[1.02] disabled:opacity-60"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  Sign in
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-white/8 pt-6">
            <p className="mb-3 text-center text-xs uppercase tracking-widest text-slate-500">
              Demo accounts
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => quickLogin("admin")}
                className="rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-brand-300 transition-colors hover:bg-white/10"
              >
                Admin
              </button>
              <button
                onClick={() => quickLogin("staff")}
                className="rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-violet-300 transition-colors hover:bg-white/10"
              >
                Staff
              </button>
            </div>
            {USE_MOCKS && (
              <p className="mt-4 text-center text-xs text-slate-500">
                Running in demo mode — data is stored locally in your browser.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
