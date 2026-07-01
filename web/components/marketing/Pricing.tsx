import Link from "next/link";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Starter",
    price: "$0",
    cadence: "forever",
    blurb: "For a single store finding its feet.",
    features: ["Up to 200 SKUs", "Low-stock alerts", "1 operator seat", "Demo AI insights"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Growth",
    price: "$49",
    cadence: "per month",
    blurb: "For growing retailers who live in the data.",
    features: [
      "Unlimited SKUs",
      "Full AI reorder guidance",
      "5 operator seats",
      "Live .NET API sync",
      "Revenue analytics",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Scale",
    price: "Custom",
    cadence: "let's talk",
    blurb: "For multi-branch operations and chains.",
    features: ["Everything in Growth", "Unlimited seats", "Self-hosted AI", "Priority support", "SSO & audit logs"],
    cta: "Contact sales",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-28">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">
            Pricing
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Simple plans that scale with you
          </h2>
          <p className="mt-5 text-lg text-slate-400">
            Start free, upgrade when it pays for itself. No card required for the demo.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-8",
                  t.featured
                    ? "border-brand-500/50 bg-gradient-to-b from-brand-600/15 to-ink-900 shadow-2xl shadow-brand-600/20"
                    : "border-white/8 card-grad"
                )}
              >
                {t.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-gradient-to-r from-brand-500 to-violet-500 px-3 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-white">{t.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{t.blurb}</p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="font-display text-5xl font-semibold text-white">{t.price}</span>
                  <span className="mb-1.5 text-sm text-slate-400">{t.cadence}</span>
                </div>
                <ul className="mt-7 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-slate-200">
                      <Check className="h-4 w-4 shrink-0 text-mint-400" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.02]",
                    t.featured
                      ? "bg-white text-ink-950"
                      : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                  )}
                >
                  {t.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
