import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Phone,
  ShieldCheck,
  ThermometerSun,
} from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { SERVICES, getService, relatedServices } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import CTABand from "@/components/CTABand";
import JsonLd from "@/components/JsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.metaTitle} | Cool Comfort Solutions`,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = relatedServices(service.slug);
  const guaranteeText =
    service.guarantee === "cooling"
      ? "If your new air conditioner's compressor fails during the first 5 years of ownership (10 years on our premium systems), we'll replace the entire condensing unit with a brand-new one within 48 hours of our diagnosis at absolutely no cost to you."
      : "If your new furnace's heat exchanger cracks during the first 5 years of ownership (10 years on our premium systems), we'll replace the entire furnace with a new one within 48 hours of our diagnosis at absolutely no cost to you.";

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: service.name, url: `/services/${service.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={service.category}
        title={service.h1}
        lead={service.lead}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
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
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent-50 px-3.5 py-1.5 text-sm font-semibold text-accent-800 ring-1 ring-accent-200">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
          </span>
          Emergency service available — reachable after hours
        </p>
      </PageHero>

      {/* Body + trust sidebar */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_20rem]">
          <div>
            {service.body.map((paragraph, i) => (
              <Reveal key={i} delay={i * 60}>
                <p className="mb-6 text-lg leading-relaxed text-slate-700 first-of-type:font-medium first-of-type:text-brand-950">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            {/* Bullets */}
            <Reveal>
              <div className="card mt-10 p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-brand-950 sm:text-2xl">
                  {service.bulletsTitle}
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-slate-700">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                        aria-hidden="true"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Guarantee callout */}
            {service.guarantee ? (
              <Reveal>
                <div className="relative mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 p-6 text-white sm:p-8">
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/25 blur-2xl"
                    aria-hidden="true"
                  />
                  <div className="relative flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-200 ring-1 ring-white/20">
                      <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-bold text-white">
                        {service.guarantee === "cooling"
                          ? "'No Lemon' Cooling Guarantee"
                          : "'No Lemon' Heating Guarantee"}
                      </h2>
                      <p className="mt-2 leading-relaxed text-brand-100">
                        {guaranteeText}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ) : null}

            {/* FAQs */}
            <Reveal>
              <section aria-labelledby={`${service.slug}-faq`} className="mt-12">
                <h2
                  id={`${service.slug}-faq`}
                  className="font-display text-2xl font-extrabold tracking-tight text-brand-950"
                >
                  Frequently asked questions
                </h2>
                <div className="mt-5 space-y-3">
                  {service.faqs.map((faq) => (
                    <details
                      key={faq.q}
                      className="group rounded-xl border border-brand-100 bg-white p-5 open:bg-brand-50/60 open:ring-1 open:ring-brand-200"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-950 [&::-webkit-details-marker]:hidden">
                        {faq.q}
                        <ChevronRight
                          className="h-5 w-5 shrink-0 text-brand-600 transition-transform duration-200 group-open:rotate-90"
                          aria-hidden="true"
                        />
                      </summary>
                      <p className="mt-3 leading-relaxed text-slate-700">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            </Reveal>
          </div>

          {/* Trust sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <div className="card p-6">
                <p className="eyebrow text-brand-700">Why choose Cool Comfort</p>
                <ul className="mt-4 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                    <span>
                      <span className="block font-bold text-brand-950">
                        Licensed &amp; insured
                      </span>
                      Texas License #{BUSINESS.license} · permits pulled as required
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ThermometerSun className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                    <span>
                      <span className="block font-bold text-brand-950">
                        Serving Baytown since {BUSINESS.since}
                      </span>
                      12+ years of experience across nearly every brand
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                    <span>
                      <span className="block font-bold text-brand-950">
                        Satisfaction guaranteed
                      </span>
                      We stand by our work with comprehensive guarantees
                    </span>
                  </li>
                </ul>
                {service.financing ? (
                  <div className="mt-5 rounded-xl bg-brand-50 p-4 ring-1 ring-brand-100">
                    <p className="font-bold text-brand-950">Financing available</p>
                    <p className="mt-1 leading-relaxed text-slate-600">
                      Hassle-free financing through Synchrony, upon credit
                      approval — for furnace and AC replacement.
                    </p>
                  </div>
                ) : null}
                <a href={BUSINESS.phoneHref} className="btn btn-accent mt-5 w-full">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {BUSINESS.phone}
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Related services */}
      {related.length > 0 ? (
        <section className="border-t border-brand-100 bg-brand-50/60 py-14 sm:py-16">
          <div className="container-x">
            <Reveal>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-950">
                Related {service.category.toLowerCase()} services
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s, i) => (
                <Reveal key={s.slug} delay={i * 70}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="card group flex h-full flex-col p-6 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                      <ServiceIcon slug={s.slug} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 font-display font-bold text-brand-950">{s.name}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                      {s.short}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-700">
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
      ) : null}

      <CTABand />
    </>
  );
}
