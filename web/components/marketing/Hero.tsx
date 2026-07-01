import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { images, img } from "@/lib/images";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Cinematic backdrop */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={img(images.hero, 2800, 78)}
          alt="Modern automated warehouse at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/70" />
        <div className="absolute inset-0 grid-bg opacity-[0.5]" />
        <div className="absolute -left-40 top-1/3 h-[36rem] w-[36rem] rounded-full bg-brand-600/25 blur-[140px]" />
        <div className="absolute right-0 top-0 h-[30rem] w-[30rem] rounded-full bg-violet-500/20 blur-[130px]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pt-32 pb-20">
        <div className="max-w-3xl">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-slate-200 backdrop-blur">
            <Sparkles className="h-4 w-4 text-gold-400" />
            Inventory intelligence, reimagined
          </div>

          <h1 className="animate-fade-up delay-100 mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Command every unit of stock with
            <span className="text-gradient"> absolute clarity.</span>
          </h1>

          <p className="animate-fade-up delay-200 mt-6 max-w-xl text-lg leading-8 text-slate-300">
            StockPilot turns raw inventory into real-time intelligence — live stock
            health, AI-driven reorder guidance, and a control room your whole team
            will love to open every morning.
          </p>

          <div className="animate-fade-up delay-300 mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
            >
              Launch the demo
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#platform"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-base font-medium text-white backdrop-blur transition-colors hover:bg-white/10"
            >
              <PlayCircle className="h-5 w-5" />
              See the platform
            </Link>
          </div>

          <dl className="animate-fade-up delay-500 mt-14 grid max-w-lg grid-cols-3 gap-6">
            {[
              { k: "99.9%", v: "Stock accuracy" },
              { k: "<200ms", v: "Live sync" },
              { k: "24/7", v: "AI monitoring" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-3xl font-semibold text-white">{s.k}</dt>
                <dd className="mt-1 text-sm text-slate-400">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 md:flex">
        <span className="text-xs uppercase tracking-[0.25em]">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-slate-400 to-transparent" />
      </div>
    </section>
  );
}
