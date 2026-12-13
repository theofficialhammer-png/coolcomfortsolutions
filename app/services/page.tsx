import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CalendarCheck, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { SERVICES, SERVICE_CATEGORIES } from "@/lib/services";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "HVAC Services in Baytown, TX",
  description:
    "AC repair, replacement & maintenance, furnace repair & installation, heat pumps, ductless mini-splits, thermostats, indoor air quality, and maintenance plans in Baytown, TX. Call (832) 779-2665.",
  alternates: { canonical: "/services" },
};

const CATEGORY_BLURBS: Record<string, string> = {
  Cooling:
    "Don't sweat the heat — from fast AC repairs to right-sized replacements and precision tune-ups, we keep Baytown cool.",
  Heating:
    "When winter arrives, you need a licensed heating contractor you can trust for your furnace or heat pump.",
  "Home Comfort":
    "Room-by-room comfort, smarter controls, cleaner air, and worry-free maintenance — everything beyond the basics.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="HVAC services in Baytown & across Harris and Chambers County"
        lead="Cool Comfort Solutions has been proudly serving the heating and AC needs of the Baytown area since 2014 — repairs, replacements, installations, and maintenance, all from licensed technicians who put clients first."
        crumbs={[{ label: "Services" }]}
      >
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href={BUSINESS.phoneHref} className="btn btn-accent">
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {BUSINESS.phone}
          </a>
          <Link href="/contact" className="btn btn-outline">
            <CalendarCheck className="h-5 w-5 text-brand-700" aria-hidden="true" />
            Schedule Service
          </Link>
        </div>
      </PageHero>

      {SERVICE_CATEGORIES.map((category, ci) => (
        <section
          key={category}
          className={`py-12 sm:py-16 ${ci % 2 === 1 ? "bg-brand-50/60" : "bg-white"}`}
        >
          <div className="container-x">
            <Reveal>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">
                {category}
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                {CATEGORY_BLURBS[category]}
              </p>
            </Reveal>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.filter((s) => s.category === category).map((s, i) => (
                <Reveal key={s.slug} delay={i * 70}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="card group flex h-full flex-col p-6 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10 hover:ring-brand-300"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                      <ServiceIcon slug={s.slug} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-brand-950">
                      {s.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {s.short}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-700">
                      Learn more
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CTABand />
    </>
  );
}
