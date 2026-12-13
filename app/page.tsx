import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CreditCard,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Snowflake,
  Star,
} from "lucide-react";
import { BUSINESS, SERVICE_CITIES } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { FEATURED_REVIEWS } from "@/lib/reviews";
import HeroVisual from "@/components/HeroVisual";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ServiceIcon from "@/components/ServiceIcon";
import StarRating from "@/components/StarRating";
import EmergencyStrip from "@/components/EmergencyStrip";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Cool Comfort Solutions | AC & Heating Services in Baytown, TX",
  description:
    "Baytown's go-to HVAC contractor since 2014. AC & furnace repair, replacement, and maintenance you can trust — 5/5 from about 175 Google reviews, emergency service available. Call (832) 779-2665.",
  alternates: { canonical: "/" },
};

const TRUST_STATS = [
  {
    icon: Star,
    title: `${BUSINESS.google.rating} rating`,
    text: `From about ${BUSINESS.google.count} Google reviews — plus ${BUSINESS.nearbyNow.rating} from ${BUSINESS.nearbyNow.count} Nearby Now reviews.`,
  },
  {
    icon: BadgeCheck,
    title: `Licensed since ${BUSINESS.since}`,
    text: `Texas HVAC License #${BUSINESS.license}. Licensed, insured, and permits pulled on every job.`,
  },
  {
    icon: ShieldCheck,
    title: "Rigorous guarantees",
    text: "Satisfaction Guarantee and 'No Lemon' equipment guarantees back every installation.",
  },
  {
    icon: Snowflake,
    title: "Trane & Honeywell",
    text: "We install and service Trane main product lines and the full Honeywell product line.",
  },
];

/** Services featured on the home page grid. */
const HOME_SERVICES = [
  "ac-repair",
  "ac-replacement",
  "ac-maintenance",
  "furnace-repair",
  "furnace-replacement",
  "heat-pumps",
  "ductless-mini-splits",
  "maintenance-plans",
].map((slug) => SERVICES.find((s) => s.slug === slug)!);

export default function HomePage() {
  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-brand-50/70 to-white">
        <svg
          className="absolute -left-10 -top-10 h-64 w-64 text-brand-200/60"
          aria-hidden="true"
        >
          <defs>
            <pattern id="hero-dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-dots)" />
        </svg>
        <div
          className="pointer-events-none absolute -right-32 top-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-x relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-800 shadow-sm ring-1 ring-brand-200">
                <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
                Serving the Baytown area since {BUSINESS.since}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-950 sm:text-5xl lg:text-[3.4rem]">
                Creating clean and comfortable environments,{" "}
                <span className="bg-gradient-to-r from-brand-600 to-brand-800 bg-clip-text text-transparent">
                  one customer at a time.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                Trust our expert technicians with your heating or cooling
                repair, replacement, or installation in the Baytown area —
                licensed, insured, and reachable after hours.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="btn btn-accent px-7 py-4 text-lg">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  Schedule Service
                </Link>
                <a href={BUSINESS.phoneHref} className="btn btn-outline px-7 py-4 text-lg">
                  <Phone className="h-5 w-5 text-brand-700" aria-hidden="true" />
                  Call {BUSINESS.phone}
                </a>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <StarRating />
                  {BUSINESS.google.rating} on Google
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4.5 w-4.5 text-brand-700" aria-hidden="true" />
                  License #{BUSINESS.license}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Snowflake className="h-4.5 w-4.5 text-brand-700" aria-hidden="true" />
                  Trane &amp; Honeywell
                </span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={200} className="lg:justify-self-end">
            <HeroVisual />
          </Reveal>
        </div>
      </section>

      {/* ========================= TRUST STATS ========================= */}
      <section className="border-y border-brand-100 bg-white">
        <div className="container-x grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STATS.map((stat, i) => (
            <Reveal key={stat.title} delay={i * 80}>
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <stat.icon className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-bold text-brand-950">{stat.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{stat.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ========================== SERVICES ========================== */}
      <section className="bg-brand-50/60 py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Services"
            title="Dependable AC & heating in Baytown"
            description="We don't think it's too much to expect from your equipment — or from us. Whatever your need, Cool Comfort Solutions is here to help."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 4) * 70}>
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
          <Reveal className="mt-10 text-center">
            <Link href="/services" className="btn btn-brand px-7 py-3.5">
              View All Services
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ========================= EMERGENCY ========================== */}
      <EmergencyStrip />

      {/* ========================= WHY CHOOSE US ====================== */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Cool Comfort"
            title="Smart homeowners know reliable comfort doesn't happen by accident"
            description="You and your family want to sleep, work, and play in an environment that stays comfortable — even in extreme heat and cold. That takes a trustworthy HVAC company."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "We put clients first",
                text: "We've gained our reputation as the go-to HVAC company in Baytown by putting clients first — and we owe our success to the loyalty of customers like you.",
              },
              {
                title: "Up-front pricing, always",
                text: "We pledge to always tell you up front what your cost will be to complete the job correctly. You are told exactly what to expect — no surprises.",
              },
              {
                title: "Champion technicians",
                text: "Our 'champion' technicians attend regular training, pass rigorous screening and drug testing, and are backed by experienced field supervisors and office support.",
              },
              {
                title: "Respect for your home",
                text: "Floor savers and drop cloths where we work, no shoes on your carpets, no smoking or swearing — and we clean up when we're finished.",
              },
              {
                title: "Focused on service",
                text: "We focus on repairs and replacements rather than new construction — so when you have a problem, a repair specialist is available to fix it.",
              },
              {
                title: "Fully licensed & insured",
                text: `Licensed contractor (TX #${BUSINESS.license}) with all municipal and state permits pulled as required — insured for Workers' Compensation and liability.`,
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 80}>
                <div className="card h-full p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                    <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-brand-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link href="/about" className="btn btn-outline px-7 py-3.5">
              More About Our Company
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ========================== FINANCING ========================== */}
      <section className="bg-brand-50/60 py-16 sm:py-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-brand-700">Financing Options</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
              Hassle-free financing for furnace &amp; AC replacement
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Most people can’t afford to install a new furnace out of pocket.
              That’s why we offer hassle-free financing options — through
              Synchrony, upon credit approval — to help take the sting out of
              that bill.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["Cash", "Check", "Credit Card", "Debit Card", "ACH Bank Draft", "90 Days Same-as-Cash*"].map(
                (option) => (
                  <li
                    key={option}
                    className="chip bg-white text-brand-900 ring-1 ring-brand-200"
                  >
                    {option}
                  </li>
                )
              )}
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              *Upon credit approval. Ask your technician for details.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BUSINESS.phoneHref} className="btn btn-accent">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Ask About Financing
              </a>
              <Link href="/about" className="btn btn-outline">
                Payment Options
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card p-7 sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-100 text-accent-800">
                <CreditCard className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-brand-950">
                “It’s your home, your money, and your choice.”
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Not sure if you should invest in a costly repair or replace
                your equipment? We take the time to educate you, present
                options, and answer your questions so you can decide what’s
                best for your budget. We fully respect that.
              </p>
              <div className="mt-6 rounded-xl bg-brand-50 p-5 ring-1 ring-brand-100">
                <p className="text-sm font-bold text-brand-950">
                  Financing through Synchrony
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Convenient financing is available for major repairs and
                  equipment upgrades, upon credit approval.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================== REVIEWS =========================== */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr]">
            <Reveal>
              <div className="mx-auto max-w-xs text-center">
                <p className="font-display text-6xl font-extrabold text-brand-950">
                  {BUSINESS.google.rating}
                </p>
                <StarRating className="mt-2 justify-center" />
                <p className="mt-2 font-semibold text-brand-950">
                  From about {BUSINESS.google.count} Google reviews
                </p>
                <p className="mt-4 border-t border-slate-200 pt-4 text-sm text-slate-600">
                  Plus {BUSINESS.nearbyNow.rating} from {BUSINESS.nearbyNow.count}{" "}
                  Nearby Now reviews
                </p>
                <Link
                  href="/reviews"
                  className="mt-5 inline-flex items-center gap-1 font-bold text-brand-700 hover:underline"
                >
                  Read all reviews
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {FEATURED_REVIEWS.map((review, i) => (
                <Reveal key={review.name} delay={i * 100}>
                  <figure className="card flex h-full flex-col p-6">
                    <Quote className="h-6 w-6 text-brand-300" aria-hidden="true" />
                    <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
                      “{review.text}”
                    </blockquote>
                    <figcaption className="mt-4">
                      <p className="font-bold text-brand-950">{review.name}</p>
                      <StarRating className="mt-1" />
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================= SERVICE AREA ========================= */}
      <section className="border-t border-brand-100 bg-brand-50/60 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Service Area"
            title="Proudly serving the Baytown area & beyond"
            description="From Baytown to Mont Belvieu, Deer Park, Pasadena, and beyond — we serve 23 communities across Harris and Chambers County."
          />
          <Reveal>
            <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2">
              {SERVICE_CITIES.map((city) => (
                <li
                  key={city}
                  className="chip bg-white text-brand-900 shadow-sm ring-1 ring-brand-200 transition hover:bg-brand-100"
                >
                  {city}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="mt-10 text-center">
            <Link href="/service-area" className="btn btn-brand px-7 py-3.5">
              See Our Service Area
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================ CTA ============================ */}
      <CTABand />
    </>
  );
}
