"use client";

import { useRouter } from "next/navigation";
import { Menu, LogOut, Search } from "lucide-react";
import { authApi, getUser, USE_MOCKS } from "@/lib/api";

export default function Topbar({ onMenu }: { onMenu: () => void }) {
  const router = useRouter();
  const user = getUser();

  const logout = () => {
    authApi.logout();
    router.push("/login");
  };

  const initials = (user?.name || user?.username || "U")
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-white/8 bg-ink-950/70 px-4 backdrop-blur-xl sm:px-6">
      <button className="text-slate-300 lg:hidden" onClick={onMenu} aria-label="Open menu">
        <Menu className="h-6 w-6" />
      </button>

      <div className="relative hidden max-w-md flex-1 sm:block">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-500" />
        <input
          placeholder="Search anything…"
          className="w-full rounded-xl border border-white/8 bg-white/5 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-brand-500/50"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        {USE_MOCKS && (
          <span className="hidden rounded-full border border-gold-400/30 bg-gold-400/10 px-3 py-1 text-xs font-medium text-gold-300 sm:inline">
            Demo mode
          </span>
        )}
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-violet-500 text-sm font-semibold text-white">
            {initials}
          </span>
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-medium text-white">{user?.name || user?.username || "Operator"}</p>
            <p className="text-xs text-slate-400">{user?.role || "Staff"}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="grid h-9 w-9 place-items-center rounded-xl border border-white/8 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
          aria-label="Sign out"
        >
          <LogOut className="h-4.5 w-4.5" />
        </button>
      </div>
    </header>
  );
}
