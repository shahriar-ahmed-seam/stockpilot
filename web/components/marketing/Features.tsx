import {
  Boxes,
  BellRing,
  BrainCircuit,
  BarChart3,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const features = [
  {
    icon: Boxes,
    title: "Real-time stock control",
    body: "Every SKU, every movement, reconciled instantly. Create, adjust and audit inventory without spreadsheets.",
  },
  {
    icon: BellRing,
    title: "Low-stock intelligence",
    body: "Per-product reorder thresholds surface what's running dry before it costs you a sale.",
  },
  {
    icon: BrainCircuit,
    title: "AI reorder guidance",
    body: "A local Gemma model reads your catalog and recommends what to restock, bundle and promote.",
  },
  {
    icon: BarChart3,
    title: "Live revenue analytics",
    body: "Seven-day revenue and order trends rendered in a clean, glanceable command center.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based access",
    body: "Admin and Staff roles with JWT-secured endpoints keep sensitive actions locked down.",
  },
  {
    icon: Zap,
    title: "Zero-setup demo mode",
    body: "Runs fully standalone with a rich mock dataset, or connect the live .NET API in one env var.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-28">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">
            Everything, in one place
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            The operating system for your stockroom
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Purpose-built for retailers who refuse to fly blind. Every feature is
            designed to remove guesswork and give your team a single source of truth.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90}>
              <article className="group card-grad relative h-full overflow-hidden rounded-2xl border border-white/8 p-7 transition-all duration-500 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-600/10">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />
                <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-violet-500/20 text-brand-300 ring-1 ring-white/10">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
