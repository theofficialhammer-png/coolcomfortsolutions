import Link from "next/link";
import type { Metadata } from "next";
import { CalendarCheck, MapPin, Phone } from "lucide-react";
import { BUSINESS, SERVICE_CITIES } from "@/lib/business";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "HVAC Service Area | 23 Cities Around Baytown, TX",
  description:
    "Cool Comfort Solutions serves Anahuac, Baytown, Channelview, Deer Park, Houston, La Porte, League City, Mont Belvieu, Pasadena, Pearland, Webster and 13 more Texas communities. Call (832) 779-2665.",
  alternates: { canonical: "/service-area" },
};

export default function ServiceAreaPage() {
  return (
    <>
      <PageHero
        eyebrow="Service Area"
        title="Serving 23 communities across Harris & Chambers County"
        lead={`Cool Comfort Solutions has been proudly serving the heating and AC needs of the Baytown area since ${BUSINESS.since}. We're proud to be an active member of the communities we serve — from Baytown to Mont Belvieu, Deer Park, and beyond.`}
        crumbs={[{ label: "Service Area" }]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <MapPin className="mx-auto h-10 w-10 text-brand-600" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">
                Looking for an HVAC company near you?
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                If you live in any of the cities below, you’ve come to the right
                place. Our licensed technicians provide AC repair, replacement,
                and maintenance, furnace repair and installation, heat pumps,
                ductless mini-splits, and indoor air quality solutions — with
                emergency service available and reachable after hours.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href={BUSINESS.phoneHref} className="btn btn-accent">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call {BUSINESS.phone}
                </a>
                <Link href="/contact" className="btn btn-outline">
                  <CalendarCheck className="h-5 w-5 text-brand-700" aria-hidden="true" />
                  Schedule Service
                </Link>
              </div>
            </div>
          </Reveal>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CITIES.map((city, i) => (
              <li key={city}>
                <Reveal delay={(i % 3) * 60}>
                  <div className="card group flex h-full items-start gap-3.5 p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-display font-bold text-brand-950">
                        {city}
                        {city === "Baytown" ? (
                          <span className="ml-2 rounded-full bg-accent-100 px-2 py-0.5 text-xs font-bold text-accent-800">
                            Home base
                          </span>
                        ) : null}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        AC &amp; heating repair, replacement, and maintenance
                        in {city}, TX.
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal>
            <p className="mt-10 text-center text-sm text-slate-500">
              Don’t see your city? Give us a call at{" "}
              <a
                href={BUSINESS.phoneHref}
                className="font-semibold text-brand-700 hover:underline"
              >
                {BUSINESS.phone}
              </a>{" "}
              — we serve the greater Baytown area and beyond.
            </p>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
