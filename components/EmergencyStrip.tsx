import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import Reveal from "./Reveal";

/** Dark, high-impact emergency strip used mid-page on the home page. */
export default function EmergencyStrip() {
  return (
    <section className="relative overflow-hidden bg-brand-950 py-14 sm:py-16">
      <div
        className="pointer-events-none absolute -left-24 top-0 h-full w-1/3 bg-gradient-to-r from-accent-900/40 to-transparent blur-3xl"
        aria-hidden="true"
      />
      <svg
        className="absolute -left-10 bottom-0 h-40 w-40 text-brand-800/60"
        aria-hidden="true"
      >
        <defs>
          <pattern id="strip-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#strip-dots)" />
      </svg>

      <div className="container-x relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full bg-accent-600/15 px-3.5 py-1.5 text-sm font-bold tracking-wider text-accent-400 ring-1 ring-accent-600/30 uppercase">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
            </span>
            Emergency service available
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            AC down? Heater out? We’re reachable after hours.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-100">
            Should your heater break down and need emergency service, you’ll be
            glad to know we are reachable after hours and are familiar with most
            every brand of equipment made. Our experienced, highly-trained HVAC
            technicians can quickly discover the problem and fix it.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={BUSINESS.phoneHref}
              className="btn btn-accent whitespace-nowrap px-8 py-4 text-lg"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {BUSINESS.phone}
            </a>
            <p className="max-w-[16rem] text-sm leading-relaxed text-brand-300 lg:text-right">
              Emergency service available — we’re reachable after hours at{" "}
              {BUSINESS.phone}.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
