import type { Metadata } from "next";
import {
  Clock,
  MapPin,
  Navigation,
  Phone,
  Siren,
} from "lucide-react";
import { BUSINESS, FULL_ADDRESS, MAPS } from "@/lib/business";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Contact Us | Phone, Hours & Location in Baytown, TX",
  description:
    "Call Cool Comfort Solutions at (832) 779-2665, visit us at 6345 Garth Rd., Suite 110-280, Baytown, TX 77521, or request service online. Mon–Fri 8–8, Sat 8–2. Emergency service available.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Phone, hours & location"
        lead="Questions about your heating or cooling? Want a free quote on a repair, replacement, or tune-up? Reach out — we're always here to answer your questions."
        crumbs={[{ label: "Contact" }]}
      />

      {/* Info cards */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <div className="card flex h-full flex-col p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Phone className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold text-brand-950">
                Call us today
              </h2>
              <a
                href={BUSINESS.phoneHref}
                className="mt-1 text-xl font-extrabold text-brand-700 hover:underline"
              >
                {BUSINESS.phone}
              </a>
              <p className="mt-2 flex-1 text-sm text-slate-600">
                Click to call — the fastest way to reach us.
              </p>
            </div>
          </Reveal>
          <Reveal delay={70}>
            <div className="card flex h-full flex-col p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Clock className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold text-brand-950">
                Hours
              </h2>
              <ul className="mt-2 space-y-1.5 text-sm">
                {BUSINESS.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-3">
                    <span className="text-slate-500">{h.days}</span>
                    <span className="font-semibold text-brand-950">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="card flex h-full flex-col p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <MapPin className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold text-brand-950">
                Visit us
              </h2>
              <address className="mt-2 text-sm not-italic leading-relaxed text-slate-600">
                {BUSINESS.name}
                <br />
                {BUSINESS.street}
                <br />
                {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
              </address>
              <a
                href={MAPS.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:underline"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
              </a>
            </div>
          </Reveal>
          <Reveal delay={210}>
            <div className="card flex h-full flex-col p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-100 text-accent-800">
                <Siren className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold text-brand-950">
                Emergency service
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                Emergency service available — we’re reachable after hours.
                Call{" "}
                <a
                  href={BUSINESS.phoneHref}
                  className="font-bold text-brand-700 hover:underline"
                >
                  {BUSINESS.phone}
                </a>{" "}
                any time.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Form + map */}
      <section className="bg-brand-50/60 py-14 sm:py-20">
        <div className="container-x grid items-start gap-8 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="eyebrow text-brand-700">Schedule Quote or Service Request</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-950">
                Send us a message
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Fill out our form to ask a question or submit a request for a
                free consultation for your heating or cooling repair. We’ll
                get back to you shortly.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-brand-100">
              <iframe
                src={MAPS.embed}
                title={`Map showing ${BUSINESS.name} at ${FULL_ADDRESS}`}
                className="h-[26rem] w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="card mt-5 p-5">
              <p className="text-sm leading-relaxed text-slate-600">
                <span className="font-bold text-brand-950">{BUSINESS.name}</span>{" "}
                — {FULL_ADDRESS}. Serving the Baytown area since{" "}
                {BUSINESS.since}. Texas HVAC License #{BUSINESS.license}.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Prefer to talk? We're one tap away."
        text="Our phones are answered during business hours — and reachable after hours for emergencies."
      />
    </>
  );
}
