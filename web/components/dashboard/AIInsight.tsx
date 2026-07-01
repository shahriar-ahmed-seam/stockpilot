"use client";

import { useState } from "react";
import { Sparkles, RefreshCw, Loader2 } from "lucide-react";
import type { Category, Product } from "@/lib/types";

function buildSnapshot(products: Product[], categories: Category[]) {
  return {
    totalProducts: products.length,
    lowStock: products.filter((p) => p.isLowStock).length,
    inventoryValue: Math.round(products.reduce((s, p) => s + p.price * p.stockQuantity, 0)),
    topLowStock: products
      .filter((p) => p.isLowStock)
      .slice(0, 5)
      .map((p) => ({ name: p.name, stockQuantity: p.stockQuantity, reorderLevel: p.reorderLevel })),
    categories: categories.map((c) => ({ name: c.name, productCount: c.productCount })),
  };
}

export default function AIInsight({
  products,
  categories,
  question,
  compact = false,
}: {
  products: Product[];
  categories: Category[];
  question?: string;
  compact?: boolean;
}) {
  const [insight, setInsight] = useState<string | null>(null);
  const [source, setSource] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ snapshot: buildSnapshot(products, categories), question }),
      });
      const data = await res.json();
      setInsight(data.insight);
      setSource(data.source);
    } catch {
      setInsight("Unable to reach the AI service right now. Please try again.");
      setSource(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-grad relative overflow-hidden rounded-2xl border border-violet-400/20 p-6">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/15 blur-3xl" />
      <div className="relative flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-brand-500">
          <Sparkles className="h-4.5 w-4.5 text-white" />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-white">StockPilot AI</h3>
          <p className="text-xs text-slate-400">
            {source === "ollama"
              ? "Gemma 3 · live"
              : source === "heuristic"
              ? "Heuristic engine"
              : "Ready to analyze"}
          </p>
        </div>
        <button
          onClick={generate}
          disabled={loading}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
          {insight ? "Regenerate" : "Analyze"}
        </button>
      </div>

      <div className="relative mt-4 min-h-[3rem]">
        {loading && !insight && (
          <div className="space-y-2">
            <div className="h-3 w-full animate-pulse rounded bg-white/5" />
            <div className="h-3 w-4/5 animate-pulse rounded bg-white/5" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-white/5" />
          </div>
        )}
        {insight ? (
          <p className={`leading-relaxed text-slate-200 ${compact ? "text-sm" : "text-[15px]"}`}>{insight}</p>
        ) : (
          !loading && (
            <p className="text-sm text-slate-400">
              Generate a plain-English read of your inventory — reorder priorities,
              overstock and where to focus next.
            </p>
          )
        )}
      </div>
    </div>
  );
}
