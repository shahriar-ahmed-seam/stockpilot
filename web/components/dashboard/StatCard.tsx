import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StatCard({
  label,
  value,
  icon: Icon,
  accent = "brand",
  hint,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  accent?: "brand" | "gold" | "mint" | "violet";
  hint?: string;
}) {
  const accents: Record<string, string> = {
    brand: "from-brand-500/20 to-brand-600/5 text-brand-300",
    gold: "from-gold-400/20 to-gold-500/5 text-gold-300",
    mint: "from-mint-400/20 to-mint-400/5 text-mint-400",
    violet: "from-violet-500/20 to-violet-500/5 text-violet-300",
  };

  return (
    <div className="card-grad group relative overflow-hidden rounded-2xl border border-white/8 p-6 transition-colors hover:border-white/15">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">{label}</p>
          <p className="mt-2 font-display text-3xl font-semibold text-white">{value}</p>
          {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
        </div>
        <span className={cn("grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ring-1 ring-white/10", accents[accent])}>
          <Icon className="h-6 w-6" />
        </span>
      </div>
    </div>
  );
}
