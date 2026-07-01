"use client";

import { useEffect, useState } from "react";
import { Tags, Boxes, Loader2 } from "lucide-react";
import { categoryApi, inventoryApi } from "@/lib/api";
import type { Category, Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

const palette = [
  "from-brand-500/25 to-brand-600/5 text-brand-300",
  "from-violet-500/25 to-violet-500/5 text-violet-300",
  "from-mint-400/25 to-mint-400/5 text-mint-400",
  "from-gold-400/25 to-gold-500/5 text-gold-300",
  "from-rose-400/25 to-rose-400/5 text-rose-300",
  "from-brand-400/25 to-violet-400/5 text-brand-200",
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [c, p] = await Promise.all([categoryApi.getAll(), inventoryApi.getAll(1, 300)]);
      setCategories(c);
      setProducts(p.items);
      setLoading(false);
    })();
  }, []);

  const valueOf = (id: number) =>
    products.filter((p) => p.categoryId === id).reduce((s, p) => s + p.price * p.stockQuantity, 0);

  if (loading) {
    return (
      <div className="grid place-items-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-brand-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-white">Categories</h1>
        <p className="mt-1 text-sm text-slate-400">How your catalog is organized</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <div key={c.id} className="card-grad group rounded-2xl border border-white/8 p-6 transition-colors hover:border-white/15">
            <div className="flex items-center justify-between">
              <span className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ring-1 ring-white/10 ${palette[i % palette.length]}`}>
                <Tags className="h-6 w-6" />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
                <Boxes className="h-3.5 w-3.5" /> {c.productCount}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-white">{c.name}</h3>
            <p className="mt-1 text-sm text-slate-400">{c.description || "—"}</p>
            <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
              <span className="text-xs text-slate-500">Stock value</span>
              <span className="font-medium text-white">{formatCurrency(valueOf(c.id))}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
