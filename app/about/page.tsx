import Link from "next/link";
import type { Metadata } from "next";
import {
  Award,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  FileBadge,
  Heart,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BUSINESS } from "@/lib/business";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "About Us | Baytown HVAC Contractor Since 2014",
  description:
    "Meet Cool Comfort Solutions — a customer-focused HVAC company in Baytown, TX since 2014. Our guarantees, what to expect, payment & financing options, and Texas license TACLA53620E.",
  alternates: { canonical: "/about" },
};

const GUARANTEES = [
  {
    icon: Award,
    title: "Performance Guarantee",
    text: "When the equipment we install is maintained and operated per the manufacturer's manuals, we promise a maintained temperature variance of no more than 3 degrees from your thermostat selection — under normal operating conditions. If the installation temperatures aren't achieved, we'll make any necessary modifications, repairs, or replacements at no charge for 5 years. This guarantee means your equipment is sized accurately for your home at the time of installation.",
  },
  {
    icon: Heart,
    title: "Satisfaction Guarantee",
    text: "Our installation technicians are the best in skill, attitude, and workmanship. They will care for your home and complete the job with speed and precision. They will not wear shoes on your carpets, they will clean up when finished, and they take personal responsibility for your satisfaction. If they haven't performed in accordance with these high standards, we won't consider the job done until you're satisfied.",
  },
  {
    icon: Sparkles,
    title: "'No Lemon' Heating Guarantee",
    text: "If your furnace's heat exchanger cracks (or your boiler sections spring a leak) during the first 5 years of ownership — 10 years on our premium systems — rather than repair or replace only the broken parts, we'll replace your entire furnace or boiler with a new one within 48 hours of our diagnosis, at absolutely no cost to you. Requires annual maintenance by us and operation per the manufacturer's manuals.",
  },
  {
    icon: ShieldCheck,
    title: "'No Lemon' Cooling Guarantee",
    text: "If your new air conditioner's compressor fails during the first 5 years of ownership — 10 years on our premium systems — we'll replace the entire condensing unit with a brand-new one within 48 hours of our diagnosis, at absolutely no cost to you. Requires annual maintenance by us and operation per the manufacturer's manuals.",
  },
];

const EXPECTATIONS = [
  {
    title: "Family-friendly technicians",
    text: "Your children won't 'learn new words' from our technicians. They're highly skilled, technically qualified, background-screened, and drug-free — and a pleasure to have in your home.",
  },
  {
    title: "Respect for your home",
    text: "We cover the floor where we work, walk with drop cloths or runners, or wear floor savers — and we clean up our work area when we're finished instead of leaving a mess.",
  },
  {
    title: "Practical advice & suggestions",
    text: "Our precision tune-up specialists check your equipment for safety and efficiency, tune it for maximum fuel efficiency, and inspect it for potential faults — saving you money on fuel bills and avoiding costly breakdowns.",
  },
  {
    title: "Fully licensed, permitted & insured",
    text: "Don't fall into the trap of hiring a company that offers a cheaper price by operating without a license, skipping required permits, or carrying inadequate insurance. We're licensed, pull all required permits, and are insured for Workers' Compensation and liability.",
  },
  {
    title: "Champion technicians, well supported",
    text: "Our technicians attend regular technical training and are backed by experienced field supervisors and office support — plus thoroughly stocked service vehicles and cutting-edge communication technology.",
  },
  {
    title: "Focused on service, not new construction",
    text: "We focus on repairs and replacements rather than spreading ourselves thin with new construction — so when you have a problem, a repair specialist is available to fix it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Excellence has been our hallmark"
        lead="Cool Comfort Solutions is a customer-focused heating and air-conditioning company — originally started in 2014. Located in Baytown, TX, we employ highly trained people whose goal is to make our company the best service company in Harris and Chambers County."
        crumbs={[{ label: "About Us" }]}
      />

      {/* Who we are */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow text-brand-700">Who We Are</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-950">
                The go-to HVAC company in Baytown
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                We specialize in designing, engineering, and installing complete
                comfort systems for owners of existing homes and buildings —
                just like yours. We take special pride in the craftsmen we train
                and employ, a fact you’ll notice immediately in the attitude
                and integrity they bring to your job site.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                We pledge to always tell you up front what your cost will be to
                complete the job correctly, and to go over any details or
                limitations that could affect your enjoyment of the end result.
                You are told exactly what to expect — up front.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                And we’re proud to be an active member of the communities we
                serve. We’d love to add you to our family of long-time
                customers.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 p-8 text-white shadow-xl shadow-brand-950/20 sm:p-10">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-brand-500/20 blur-2xl"
                aria-hidden="true"
              />
              <Quote className="h-8 w-8 text-brand-300" aria-hidden="true" />
              <blockquote className="mt-4 font-display text-xl font-bold leading-relaxed">
                “If at any time during the first year of installation, you are
                not 100% satisfied with the performance of the equipment, our
                service, or even our people, we will, within 30 days of your
                request, remove the system and cheerfully refund the entire
                amount of the contract.“
              </blockquote>
              <p className="mt-5 text-sm font-semibold tracking-wide text-brand-200">
                — Our exclusive written guarantee
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Guarantees */}
      <section className="bg-brand-50/60 py-14 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Guarantees"
            title="Thinking about replacing your old heating or AC system?"
            description="Find out how we ensure your satisfaction. Every guarantee below is backed in writing when you choose Cool Comfort Solutions to contract your job."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {GUARANTEES.map((g, i) => (
              <Reveal key={g.title} delay={(i % 2) * 90}>
                <div className="card flex h-full flex-col p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <g.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-brand-950">
                    {g.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {g.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="What to Expect"
            title="What you can expect when you choose Cool Comfort"
            description="From the first call to the final walkthrough, here's how our 'champion' technicians treat you and your home."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EXPECTATIONS.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 80}>
                <div className="card h-full p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 font-display text-lg font-bold text-brand-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Payment & financing */}
      <section className="bg-brand-50/60 py-14 sm:py-20">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow text-brand-700">Payment & Financing Options</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-950">
                Multiple payment options for your convenience
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                When the job is finished, you have the option of paying by cash
                or check — or use a credit card, debit card, or a bank draft
                through the federal ACH system. Upon credit approval, you may
                also have the option of our 90 Days Same-as-Cash professional
                courtesy card.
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
                *Upon credit approval.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="card p-7 sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-100 text-accent-800">
                <CreditCard className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-brand-950">
                We offer financing through Synchrony!
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                If you’re in need of major repairs or just want to upgrade your
                existing equipment, we have convenient financing options
                available upon credit approval. Most people can’t afford to
                install a new furnace out of pocket — that’s why we make it
                hassle-free.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={BUSINESS.phoneHref} className="btn btn-accent">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Ask About Financing
                </a>
                <Link href="/contact" className="btn btn-outline">
                  <CalendarCheck className="h-5 w-5 text-brand-700" aria-hidden="true" />
                  Schedule Service
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* License */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x">
          <Reveal>
            <div className="card flex flex-col items-center gap-5 p-8 text-center sm:p-12">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                <FileBadge className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl font-extrabold text-brand-950 sm:text-3xl">
                Licensed, permitted &amp; insured
              </h2>
              <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
                Cool Comfort Solutions is a licensed Texas HVAC contractor —
                License #{BUSINESS.license} — and obtains all municipal and
                state permits as required. We’re insured for Workers’
                Compensation and for liability insurance.
              </p>
              <p className="max-w-2xl text-slate-600">
                Why does that matter? If a worker is injured and the contractor
                isn’t insured, you can be held liable. Our compliance with
                codes and insurance coverage means you’re never dealing with a
                fly-by-night company that can leave you hung out to dry.
              </p>
              <div className="mt-2 inline-flex items-center gap-2 rounded-xl bg-brand-50 px-5 py-3 ring-1 ring-brand-200">
                <BadgeCheck className="h-5 w-5 text-brand-700" aria-hidden="true" />
                <span className="font-bold text-brand-950">
                  TX License #{BUSINESS.license}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
