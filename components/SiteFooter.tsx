import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { BUSINESS, FULL_ADDRESS, SERVICE_CITIES } from "@/lib/business";
import { SERVICES } from "@/lib/services";

export default function SiteFooter() {
  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 text-white"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
              >
                <path strokeLinecap="round" d="M12 2v20M4 6l16 12M4 18L20 6M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2" />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-extrabold tracking-tight text-white">
                Cool Comfort
              </span>
              <span className="block text-[0.68rem] font-bold tracking-[0.22em] text-brand-300">
                SOLUTIONS
              </span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-brand-200">
            {BUSINESS.tagline}
          </p>
          <div className="mt-5 space-y-3 text-sm">
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center gap-2.5 font-bold text-white hover:text-brand-200"
            >
              <Phone className="h-4 w-4 text-brand-300" aria-hidden="true" />
              {BUSINESS.phone}
            </a>
            <p className="flex items-start gap-2.5 text-brand-200">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
              {FULL_ADDRESS}
            </p>
          </div>
          <p className="mt-5 inline-flex rounded-lg bg-brand-900 px-3 py-2 text-sm font-semibold text-white ring-1 ring-brand-700">
            TX HVAC License #{BUSINESS.license}
          </p>
        </div>

        {/* Services */}
        <nav aria-label="Footer services">
          <h2 className="eyebrow text-brand-300">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-brand-100 transition hover:text-white hover:underline"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company */}
        <nav aria-label="Footer company">
          <h2 className="eyebrow text-brand-300">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/services" className="text-brand-100 transition hover:text-white hover:underline">
                All Services
              </Link>
            </li>
            <li>
              <Link href="/air-quality" className="text-brand-100 transition hover:text-white hover:underline">
                Air Quality
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-brand-100 transition hover:text-white hover:underline">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="text-brand-100 transition hover:text-white hover:underline">
                Reviews
              </Link>
            </li>
            <li>
              <Link href="/service-area" className="text-brand-100 transition hover:text-white hover:underline">
                Service Area
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-brand-100 transition hover:text-white hover:underline">
                Contact
              </Link>
            </li>
          </ul>
          <h2 className="eyebrow mt-8 text-brand-300">Hours</h2>
          <ul className="mt-4 space-y-1.5 text-sm text-brand-200">
            {BUSINESS.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-right">{h.time}</span>
              </li>
            ))}
          </ul>
        </nav>

        {/* Service area */}
        <div>
          <h2 className="eyebrow text-brand-300">Service Area</h2>
          <ul className="mt-4 flex flex-wrap gap-1.5 text-xs">
            {SERVICE_CITIES.map((city) => (
              <li
                key={city}
                className="rounded-full bg-brand-900/80 px-2.5 py-1 text-brand-200 ring-1 ring-brand-800"
              >
                {city}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-brand-300">
            Serving the Baytown area since {BUSINESS.since}. Emergency service
            available — reachable after hours.
          </p>
        </div>
      </div>

      <div className="border-t border-brand-900">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-sm text-brand-300 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p>
            Texas HVAC License #{BUSINESS.license} · Licensed &amp; Insured
          </p>
        </div>
      </div>
    </footer>
  );
}
