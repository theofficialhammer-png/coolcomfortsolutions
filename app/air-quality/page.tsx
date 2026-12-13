import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Fan,
  Phone,
  ShieldAlert,
  ShoppingCart,
  Sparkles,
  Wind,
} from "lucide-react";
import { BUSINESS } from "@/lib/business";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Air Quality Products in Baytown, TX | Filters, Sterilization & CO Detectors",
  description:
    "Filter store, air filter guidelines (MERV 8–13), air sterilization with UV germicidal lights, and carbon monoxide detectors from Cool Comfort Solutions in Baytown, TX. Call (832) 779-2665.",
  alternates: { canonical: "/air-quality" },
};

const MERV_LEVELS = [
  {
    name: "MERV 8",
    tag: "Most economical",
    description:
      "An entry-level pleated filter that offers improved filtration over common fiberglass filters. Attracts common large household allergens like dust, pollen, and mold spores — with low resistance to airflow.",
  },
  {
    name: "MERV 11",
    tag: "Better filtration",
    description:
      "Adds highly specialized synthetic media and higher initial efficiency. Also attracts smaller particulate like pet dander and small dust particles.",
  },
  {
    name: "MERV 13",
    tag: "Ultimate performance",
    description:
      "Removes 90% of particles sized from 1–3 microns — including smoke and bacteria — for the ultimate filter performance in residential and commercial applications.",
  },
];

export default function AirQualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Air Quality Products"
        title="Breathe easy with Cool Comfort's air quality products"
        lead="From high-efficiency filters to air sterilization and carbon monoxide detectors, we've got our IAQ bases covered in Baytown — improving air quality throughout Harris and Chambers County."
        crumbs={[{ label: "Air Quality" }]}
      >
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href={BUSINESS.phoneHref} className="btn btn-accent">
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {BUSINESS.phone}
          </a>
          <Link href="/services/indoor-air-quality" className="btn btn-outline">
            Explore IAQ Services
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      {/* Filter store */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-brand-700">Filter Store</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-950">
              Harris &amp; Chambers County’s easiest solution to dirty air
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Standard air filters do their job — but upgrading yours is an
              easy way to get cleaner air from your HVAC system. We stock
              several high-efficiency filters in our shop, tested by Baytown
              air quality experts and from our recommended brands.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Let us upgrade your unit with a thicker or electrostatic filter",
                "Retrofit an electrostatic or HEPA filter with our staff's help",
                "1-inch filters: check monthly, replace every 1–2 months",
                "Thicker filters can typically go twice as long between changes",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BUSINESS.phoneHref} className="btn btn-brand">
                <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                Order Filters
              </a>
              <Link href="/contact" className="btn btn-outline">
                <CalendarCheck className="h-5 w-5 text-brand-700" aria-hidden="true" />
                Schedule Service
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card p-7 sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Fan className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-brand-950">
                Why your furnace filter matters
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Your filter protects your heating and cooling equipment. We’re
                often called out for a heater repair only to find out the issue
                is a clogged filter. The benefits of installing a high-end
                filter include:
              </p>
              <ul className="mt-4 grid gap-2.5 text-slate-700 sm:grid-cols-2">
                {[
                  "Lowered amounts of dust",
                  "Fewer change-outs",
                  "Less pet dander in the air",
                  "Enhanced system efficiency",
                  "Smoother equipment operation",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filter guidelines */}
      <section className="bg-brand-50/60 py-14 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Air Filter Guidelines"
            title="Which filter is right for your home?"
            description="MERV ratings describe how fine a filter's media is. For most homes, MERV 8 to 11 is a good fit — unless your system is designed for higher. All pleated filters below are replaced every 90 days under normal use."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {MERV_LEVELS.map((level, i) => (
              <Reveal key={level.name} delay={i * 90}>
                <div className="card flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                      <Wind className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <span className="chip bg-brand-50 text-brand-800 ring-1 ring-brand-200">
                      {level.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-brand-950">
                    {level.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {level.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-slate-500">
              Tip: don’t grab a filter you can see through. Those $0.99 blue
              ones don’t provide much protection. Buy the same size as yours —
              measure it — and read the packaging: some brands are designed
              for pet dander, others for seasonal allergies.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Sterilization + CO detectors */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-7 sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-extrabold text-brand-950">
                Air Sterilization
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">
                No matter how tidy your house is, your air will still contain
                pollen, viruses, dust, and pet dander. Installing air
                sanitizers or UV germicidal lights in your HVAC system helps
                inactivate viruses and mold — a powerful way to keep the air
                your family breathes cleaner.
              </p>
              <p className="mt-3 leading-relaxed text-slate-600">
                We can also recommend improved filters, clean your ducts, and
                install humidification systems.
              </p>
              <a href={BUSINESS.phoneHref} className="btn btn-brand mt-6">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Ask About Air Sterilization
              </a>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card h-full p-7 sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-100 text-accent-800">
                <ShieldAlert className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-extrabold text-brand-950">
                Carbon Monoxide Detectors
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">
                An important line of defense for the ones you love. Today most
                every family is aware of the dangers of carbon monoxide
                poisoning and has at least one CO detector in their home.
              </p>
              <p className="mt-3 leading-relaxed text-slate-600">
                The smartest families have CO detectors installed on every
                level of their home — including one next to their heating
                equipment. That’s the safest way to protect your family from
                deadly carbon monoxide poisoning.
              </p>
              <a href={BUSINESS.phoneHref} className="btn btn-accent mt-6">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Protect Your Family
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cross-link strip */}
      <section className="border-t border-brand-100 bg-brand-50/60 py-10">
        <div className="container-x flex flex-col items-center gap-3 text-center">
          <p className="max-w-2xl text-slate-600">
            Looking for the full picture — testing, dehumidifiers, humidifiers,
            air exchangers, and duct services? Explore our indoor air quality
            services.
          </p>
          <Link href="/services/indoor-air-quality" className="btn btn-outline">
            Indoor Air Quality Services
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CTABand />
    </>
  );
}
