"use client";

import { useMemo } from "react";
import type { SalesPoint } from "@/lib/types";
import { formatCompact } from "@/lib/utils";

export default function RevenueChart({ data }: { data: SalesPoint[] }) {
  const { path, area, points, max } = useMemo(() => {
    const w = 640;
    const h = 220;
    const pad = 24;
    const max = Math.max(...data.map((d) => d.revenue)) * 1.15;
    const stepX = (w - pad * 2) / (data.length - 1);
    const coords = data.map((d, i) => {
      const x = pad + i * stepX;
      const y = h - pad - (d.revenue / max) * (h - pad * 2);
      return { x, y, ...d };
    });
    const line = coords
      .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ");
    const area = `${line} L ${coords[coords.length - 1].x} ${h - pad} L ${coords[0].x} ${h - pad} Z`;
    return { path: line, area, points: coords, max };
  }, [data]);

  return (
    <div className="card-grad rounded-2xl border border-white/8 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-slate-400">Revenue · last 7 days</h3>
          <p className="mt-1 font-display text-2xl font-semibold text-white">
            ${formatCompact(data.reduce((s, d) => s + d.revenue, 0))}
          </p>
        </div>
        <span className="rounded-full bg-mint-400/15 px-3 py-1 text-xs font-medium text-mint-400">
          +18.2%
        </span>
      </div>

      <svg viewBox="0 0 640 220" className="mt-4 h-56 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="revline" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8b93ff" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#rev)" />
        <path d={path} fill="none" stroke="url(#revline)" strokeWidth="2.5" strokeLinecap="round" />
        {points.map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r="4" fill="#0a0d1a" stroke="#c084fc" strokeWidth="2" />
            <text x={p.x} y="212" textAnchor="middle" className="fill-slate-500" fontSize="11">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
