import { NextResponse } from "next/server";

// =============================================================================
// StockPilot AI — Ollama (gemma3:4b) proxy with graceful fallback.
// Runs against a local/self-hosted Ollama when OLLAMA_URL is reachable;
// otherwise returns a deterministic heuristic summary so the feature still
// works in serverless environments (e.g. Vercel).
// =============================================================================

export const runtime = "nodejs";
export const maxDuration = 30;

const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "gemma3:4b";

interface StockSnapshot {
  totalProducts: number;
  lowStock: number;
  inventoryValue: number;
  topLowStock: { name: string; stockQuantity: number; reorderLevel?: number }[];
  categories: { name: string; productCount: number }[];
}

function heuristicInsight(s: StockSnapshot): string {
  const lines: string[] = [];
  lines.push(
    `Your catalog holds ${s.totalProducts} products worth about $${s.inventoryValue.toLocaleString()} at retail.`
  );
  if (s.lowStock > 0) {
    const names = s.topLowStock.map((p) => `${p.name} (${p.stockQuantity} left)`).join(", ");
    lines.push(
      `${s.lowStock} item${s.lowStock > 1 ? "s are" : " is"} at or below reorder level — prioritise restocking ${names}.`
    );
  } else {
    lines.push("Stock levels are healthy across every category. No urgent reorders needed.");
  }
  const biggest = [...s.categories].sort((a, b) => b.productCount - a.productCount)[0];
  if (biggest) {
    lines.push(
      `${biggest.name} is your deepest category with ${biggest.productCount} SKUs — consider bundle promotions to accelerate turnover.`
    );
  }
  return lines.join(" ");
}

async function askOllama(snapshot: StockSnapshot, question?: string): Promise<string | null> {
  const prompt = `You are StockPilot AI, an inventory analyst for a computer hardware retailer.
Given this snapshot, give a concise, professional insight (max 4 sentences). Be specific and actionable.

Snapshot: ${JSON.stringify(snapshot)}
${question ? `Question from the operator: ${question}` : ""}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    const res = await fetch(`${OLLAMA_URL}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: OLLAMA_MODEL, prompt, stream: false }),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const data = (await res.json()) as { response?: string };
    return data.response?.trim() || null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  let body: { snapshot?: StockSnapshot; question?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const snapshot = body.snapshot;
  if (!snapshot) return NextResponse.json({ error: "snapshot required" }, { status: 400 });

  const ai = await askOllama(snapshot, body.question);
  if (ai) return NextResponse.json({ insight: ai, source: "ollama" });
  return NextResponse.json({ insight: heuristicInsight(snapshot), source: "heuristic" });
}
