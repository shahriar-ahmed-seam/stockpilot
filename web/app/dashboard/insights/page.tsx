"use client";

import { useEffect, useState } from "react";
import { Sparkles, Send, Loader2 } from "lucide-react";
import AIInsight from "@/components/dashboard/AIInsight";
import { categoryApi, inventoryApi } from "@/lib/api";
import type { Category, Product } from "@/lib/types";

const prompts = [
  "What should I reorder first?",
  "Which products are overstocked?",
  "Where is my margin hiding?",
  "Summarize inventory health.",
];

export default function InsightsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<{ text: string; source: string } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const [p, c] = await Promise.all([inventoryApi.getAll(1, 300), categoryApi.getAll()]);
      setProducts(p.items);
      setCategories(c);
    })();
  }, []);

  const ask = async (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    setAnswer(null);
    try {
      const snapshot = {
        totalProducts: products.length,
        lowStock: products.filter((p) => p.isLowStock).length,
        inventoryValue: Math.round(products.reduce((s, p) => s + p.price * p.stockQuantity, 0)),
        topLowStock: products.filter((p) => p.isLowStock).slice(0, 5).map((p) => ({ name: p.name, stockQuantity: p.stockQuantity, reorderLevel: p.reorderLevel })),
        categories: categories.map((c) => ({ name: c.name, productCount: c.productCount })),
      };
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ snapshot, question: q }),
      });
      const data = await res.json();
      setAnswer({ text: data.insight, source: data.source });
    } catch {
      setAnswer({ text: "Unable to reach the AI service right now.", source: "" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-white">AI Insights</h1>
        <p className="mt-1 text-sm text-slate-400">
          Powered by a local Gemma 3 model via Ollama, with a heuristic fallback.
        </p>
      </div>

      <AIInsight products={products} categories={categories} />

      {/* Ask panel */}
      <div className="card-grad rounded-2xl border border-white/8 p-6">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-violet-400" />
          <h3 className="font-semibold text-white">Ask StockPilot AI</h3>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {prompts.map((p) => (
            <button
              key={p}
              onClick={() => {
                setQuestion(p);
                ask(p);
              }}
              className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {p}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(question);
          }}
          className="mt-4 flex gap-2"
        >
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask anything about your inventory…"
            className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500/50"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-brand-500 px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Ask
          </button>
        </form>

        {answer && (
          <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.03] p-5 animate-fade-up">
            <p className="leading-relaxed text-slate-200">{answer.text}</p>
            {answer.source && (
              <p className="mt-3 text-xs text-slate-500">
                Source: {answer.source === "ollama" ? "Gemma 3 (Ollama)" : "Heuristic engine"}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
