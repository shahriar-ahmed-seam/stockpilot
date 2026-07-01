import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { images, img } from "@/lib/images";

export default function CTA() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src={img(images.warehouse, 2000, 74)}
              alt="Warehouse operations"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/50" />
            <div className="relative px-8 py-20 sm:px-16">
              <h2 className="max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                Stop guessing. Start piloting your stock.
              </h2>
              <p className="mt-5 max-w-xl text-lg text-slate-300">
                Launch the full experience in your browser right now — no signup, no
                install. Your first insight is one click away.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/dashboard"
                  className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
                >
                  Open the dashboard
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-medium text-white backdrop-blur transition-colors hover:bg-white/10"
                >
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
