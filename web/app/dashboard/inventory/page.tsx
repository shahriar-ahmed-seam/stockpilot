"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  RefreshCw,
  Filter,
  Loader2,
} from "lucide-react";
import ProductModal from "@/components/dashboard/ProductModal";
import ConfirmDialog from "@/components/dashboard/ConfirmDialog";
import { inventoryApi, categoryApi, getUser } from "@/lib/api";
import type { Category, CreateProductRequest, Product } from "@/lib/types";
import { formatCurrency, cn } from "@/lib/utils";

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [lowOnly, setLowOnly] = useState(false);
  const [categoryId, setCategoryId] = useState<number>(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const user = getUser();
  const isAdmin = user?.role === "Admin";

  const load = async () => {
    const [p, c] = await Promise.all([inventoryApi.getAll(1, 300), categoryApi.getAll()]);
    setProducts(p.items);
    setCategories(c);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const refresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const q = search.toLowerCase();
      const matchSearch = p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
      const matchLow = !lowOnly || p.isLowStock;
      const matchCat = !categoryId || p.categoryId === categoryId;
      return matchSearch && matchLow && matchCat;
    });
  }, [products, search, lowOnly, categoryId]);

  const save = async (data: CreateProductRequest) => {
    if (editing) await inventoryApi.update(editing.id, data);
    else await inventoryApi.create(data);
    await load();
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    await inventoryApi.delete(deleting.id);
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-white">Inventory</h1>
          <p className="mt-1 text-sm text-slate-400">{products.length} products across {categories.length} categories</p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
        >
          <Plus className="h-4 w-4" /> Add product
        </button>
      </div>

      {/* Toolbar */}
      <div className="card-grad flex flex-wrap items-center gap-3 rounded-2xl border border-white/8 p-4">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or SKU…"
            className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-brand-500/50"
          />
        </div>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(Number(e.target.value))}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-brand-500/50 [&>option]:bg-ink-850"
        >
          <option value={0}>All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <button
          onClick={() => setLowOnly((v) => !v)}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
            lowOnly ? "bg-gold-400/20 text-gold-300 ring-1 ring-gold-400/30" : "border border-white/10 text-slate-300 hover:bg-white/5"
          )}
        >
          <Filter className="h-4 w-4" /> Low stock
        </button>
        <button
          onClick={refresh}
          disabled={refreshing}
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition-colors hover:bg-white/5"
        >
          <RefreshCw className={cn("h-4.5 w-4.5", refreshing && "animate-spin")} />
        </button>
      </div>

      {/* Table */}
      <div className="card-grad overflow-hidden rounded-2xl border border-white/8">
        {loading ? (
          <div className="grid place-items-center py-24">
            <Loader2 className="h-8 w-8 animate-spin text-brand-400" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-24 text-center text-slate-400">No products match your filters.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/8 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Product</th>
                  <th className="px-6 py-4 font-medium">Category</th>
                  <th className="px-6 py-4 font-medium">Price</th>
                  <th className="px-6 py-4 font-medium">Stock</th>
                  <th className="px-6 py-4 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="relative h-11 w-11 overflow-hidden rounded-lg bg-white/5 ring-1 ring-white/10">
                          {p.imageUrl && (
                            <Image src={p.imageUrl} alt="" fill sizes="44px" className="object-cover" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-white">{p.name}</p>
                          <p className="text-xs text-slate-500">{p.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-slate-300">{p.categoryName}</td>
                    <td className="px-6 py-3.5 font-medium text-white">{formatCurrency(p.price)}</td>
                    <td className="px-6 py-3.5">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                          p.stockQuantity === 0
                            ? "bg-rose-500/15 text-rose-300"
                            : p.isLowStock
                            ? "bg-gold-400/15 text-gold-300"
                            : "bg-mint-400/15 text-mint-400"
                        )}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {p.stockQuantity} {p.stockQuantity === 0 ? "out" : p.isLowStock ? "low" : "in stock"}
                      </span>
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setEditing(p);
                            setModalOpen(true);
                          }}
                          className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                          aria-label="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        {isAdmin && (
                          <button
                            onClick={() => setDeleting(p)}
                            className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-rose-500/15 hover:text-rose-300"
                            aria-label="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-center text-sm text-slate-500">
        Showing {filtered.length} of {products.length} products
      </p>

      <ProductModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={save}
        categories={categories}
        product={editing}
      />
      <ConfirmDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
        title="Delete product"
        message={`Delete "${deleting?.name}"? This action cannot be undone.`}
        confirmText="Delete"
      />
    </div>
  );
}
