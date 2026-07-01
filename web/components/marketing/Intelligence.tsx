import { BrainCircuit, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Intelligence() {
  return (
    <section id="intelligence" className="relative py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="card-grad relative overflow-hidden rounded-[2rem] border border-white/8 p-10 sm:p-16">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-[120px]" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-brand-600/20 blur-[120px]" />

          <div className="relative grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-200">
                <Sparkles className="h-4 w-4" />
                Powered by Gemma 3 · runs on your hardware
              </div>
              <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                An analyst that never sleeps
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                StockPilot AI reads your live catalog and writes plain-English guidance:
                what to reorder, what's overstocked, and where the next dollar of margin
                is hiding. It runs against a local Ollama model — your data never leaves
                your infrastructure.
              </p>
              <ul className="mt-7 grid gap-3 text-slate-200 sm:grid-cols-2">
                {[
                  "Reorder recommendations",
                  "Overstock detection",
                  "Category performance",
                  "Natural-language Q&A",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm">
                    <BrainCircuit className="h-4 w-4 text-violet-400" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <div className="glass-strong rounded-2xl p-6">
                <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-brand-500">
                    <Sparkles className="h-4 w-4 text-white" />
                  </span>
                  <span className="text-sm font-medium text-white">StockPilot AI</span>
                  <span className="ml-auto flex items-center gap-1.5 text-xs text-mint-400">
                    <span className="h-2 w-2 rounded-full bg-mint-400 animate-pulse-ring" />
                    live
                  </span>
                </div>
                <div className="mt-4 space-y-4 text-sm leading-6">
                  <p className="text-slate-400">
                    <span className="text-slate-500">You:</span> What needs attention today?
                  </p>
                  <div className="rounded-xl bg-white/[0.04] p-4 text-slate-200 ring-1 ring-white/5">
                    Four SKUs are at or below reorder level — prioritise the{" "}
                    <span className="text-white">Corsair Vengeance 32GB DDR5</span> (2 left)
                    and <span className="text-white">RTX 4070 Super</span> (3 left). Graphics
                    Cards is your deepest category; a mid-tier bundle could lift turnover
                    into the weekend rush.
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
