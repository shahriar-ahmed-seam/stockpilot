import Image from "next/image";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { images, img } from "@/lib/images";

const points = [
  "Glanceable KPIs — total value, low-stock count and category depth at a glance",
  "Inline editing, stock adjustments and audit-friendly activity feed",
  "Search, filter and sort thousands of SKUs without a beat of lag",
];

export default function Showcase() {
  return (
    <section id="platform" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 -z-10 grid-bg opacity-30" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
            The command center
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            A control room your team opens first, every day
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            No clutter. No training manual. StockPilot presents exactly what matters —
            beautifully — so decisions happen in seconds, not spreadsheets.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-slate-200">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint-400/15 text-mint-400">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-[15px] leading-6">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="glow relative rounded-3xl">
            <div className="glass-strong overflow-hidden rounded-3xl p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={img(images.analytics, 1400, 78)}
                  alt="StockPilot analytics dashboard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl glass px-4 py-3">
                  <div>
                    <p className="text-xs text-slate-400">Inventory value</p>
                    <p className="font-display text-2xl font-semibold text-white">$182,940</p>
                  </div>
                  <span className="rounded-full bg-mint-400/15 px-3 py-1 text-xs font-medium text-mint-400">
                    +12.4% this week
                  </span>
                </div>
              </div>
            </div>
            <div className="animate-float absolute -right-4 -top-6 hidden rounded-2xl glass-strong px-4 py-3 shadow-xl sm:block">
              <p className="text-xs text-slate-400">Low stock</p>
              <p className="font-display text-xl font-semibold text-gold-400">4 items</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
