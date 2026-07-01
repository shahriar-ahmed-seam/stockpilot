"use client";

import { FormEvent, useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";
import type { Category, CreateProductRequest, Product } from "@/lib/types";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CreateProductRequest) => Promise<void>;
  categories: Category[];
  product: Product | null;
}

const empty = { name: "", sku: "", description: "", price: 0, stockQuantity: 0, categoryId: 0 };

export default function ProductModal({ isOpen, onClose, onSave, categories, product }: Props) {
  const [form, setForm] = useState<CreateProductRequest>(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        sku: product.sku,
        description: product.description ?? "",
        price: product.price,
        stockQuantity: product.stockQuantity,
        categoryId: product.categoryId,
      });
    } else {
      setForm({ ...empty, categoryId: categories[0]?.id ?? 0 });
    }
    setError(null);
  }, [product, categories, isOpen]);

  if (!isOpen) return null;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save product");
    } finally {
      setSaving(false);
    }
  };

  const field =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-slate-500 outline-none transition-colors focus:border-brand-500/60";

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-2xl glass-strong p-6 animate-fade-up">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{product ? "Edit product" : "Add product"}</h3>
          <button onClick={onClose} className="text-slate-400 transition-colors hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-4">
          {error && (
            <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-200">
              {error}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-sm text-slate-300">Product name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} placeholder="NVIDIA RTX 4090" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm text-slate-300">SKU</label>
              <input required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className={field} placeholder="GPU-RTX-4090" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-slate-300">Category</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: Number(e.target.value) })}
                className={`${field} [&>option]:bg-ink-850`}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm text-slate-300">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className={field} placeholder="Optional description" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm text-slate-300">Price (USD)</label>
              <input type="number" step="0.01" min="0" required value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className={field} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-slate-300">Stock quantity</label>
              <input type="number" min="0" required value={form.stockQuantity} onChange={(e) => setForm({ ...form, stockQuantity: Number(e.target.value) })} className={field} />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.02] disabled:opacity-60">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {product ? "Save changes" : "Add product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
