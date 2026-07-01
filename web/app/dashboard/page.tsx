"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Boxes,
  AlertTriangle,
  TrendingUp,
  Wallet,
  ArrowRight,
  PackagePlus,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
} from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import AIInsight from "@/components/dashboard/AIInsight";
import { inventoryApi, categoryApi } from "@/lib/api";
import type { Product, Category } from "@/lib/types";
import { mockActivity, mockSales } from "@/lib/mock-data";
import { formatCurrency, relativeTime } from "@/lib/utils";

const activityIcon = {
  restock: PackagePlus,
  sale: ArrowUpRight,
  create: PackagePlus,
  update: ArrowDownRight,
  alert: Bell,
} as const;

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [p, c] = await Promise.all([inventoryApi.getAll(1, 200), categoryApi.getAll()]);
      setProducts(p.items);
      setCategories(c);
      setLoading(false);
    })();
  }, []);

  const lowStock = products.filter((p) => p.isLowStock);
  const totalValue = products.reduce((s, p) => s + p.price * p.stockQuantity, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">Welcome back</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">Command Center</h1>
        </div>
        <Link
          href="/dashboard/inventory"
          className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
        >
          Manage inventory
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total products" value={loading ? "—" : String(products.length)} icon={Boxes} accent="brand" hint={`${categories.length} categories`} />
        <StatCard label="Low stock" value={loading ? "—" : String(lowStock.length)} icon={AlertTriangle} accent="gold" hint="At or below reorder level" />
        <StatCard label="Inventory value" value={loading ? "—" : formatCurrency(totalValue)} icon={Wallet} accent="mint" hint="Retail valuation" />
        <StatCard label="Weekly revenue" value={formatCurrency(mockSales.reduce((s, d) => s + d.revenue, 0))} icon={TrendingUp} accent="violet" hint="Trailing 7 days" />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart data={mockSales} />
        </div>
        <AIInsight products={products} categories={categories} />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Low stock */}
        <div className="card-grad rounded-2xl border border-white/8 p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white">Needs attention</h3>
            <Link href="/dashboard/inventory" className="text-sm text-brand-400 hover:text-brand-300">
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-2">
            {loading ? (
              [...Array(4)].map((_, i) => <div key={i} className="h-14 animate-pulse rounded-xl bg-white/5" />)
            ) : lowStock.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">Everything is well stocked. 🎉</p>
            ) : (
              lowStock.slice(0, 5).map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-white">{p.name}</p>
                    <p className="text-xs text-slate-500">{p.sku}</p>
                  </div>
                  <span className="rounded-full bg-gold-400/15 px-3 py-1 text-xs font-medium text-gold-300">
                    {p.stockQuantity} left
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Activity */}
        <div className="card-grad rounded-2xl border border-white/8 p-6">
          <h3 className="font-semibold text-white">Recent activity</h3>
          <div className="mt-4 space-y-1">
            {mockActivity.map((a) => {
              const Icon = activityIcon[a.type];
              return (
                <div key={a.id} className="flex gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/[0.03]">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/5 text-slate-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm text-slate-200">{a.message}</p>
                    <p className="text-xs text-slate-500">{relativeTime(a.timestamp)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
