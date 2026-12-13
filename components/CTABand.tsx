import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import Reveal from "./Reveal";

interface CTABandProps {
  title?: string;
  text?: string;
}

/** Big conversion band reused at the bottom of pages. */
export default function CTABand({
  title = "Let's get your home comfortable.",
  text = "Trust our expert technicians with your heating or cooling repair, replacement, or installation in the Baytown area. Call today — emergency service is available.",
}: CTABandProps) {
  return (
    <section className="container-x py-16 sm:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 px-6 py-12 text-center shadow-xl shadow-brand-950/20 sm:px-12 sm:py-16">
          {/* Decorations */}
          <div
            className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-accent-600/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-100">{text}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={BUSINESS.phoneHref} className="btn btn-accent w-full sm:w-auto">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {BUSINESS.phone}
              </a>
              <Link href="/contact" className="btn btn-ghost-light w-full sm:w-auto">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Schedule Service
              </Link>
            </div>
            <p className="mt-5 text-sm text-brand-300">
              Texas HVAC License #{BUSINESS.license} · Serving the Baytown area since{" "}
              {BUSINESS.since}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
