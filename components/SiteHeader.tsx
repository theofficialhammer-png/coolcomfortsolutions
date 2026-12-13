"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, ChevronDown, ChevronRight, Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import ServiceIcon from "./ServiceIcon";

const PAGES = [
  { label: "Air Quality", href: "/air-quality" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Service Area", href: "/service-area" },
  { label: "Contact", href: "/contact" },
];

const CATEGORIES = ["Cooling", "Heating", "Home Comfort"] as const;

function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 rounded-md py-1"
      aria-label={`${BUSINESS.name} — home`}
    >
      <span
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-md shadow-brand-900/20"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
          <path strokeLinecap="round" d="M12 2v20M4 6l16 12M4 18L20 6M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-extrabold tracking-tight text-brand-950">
          Cool Comfort
        </span>
        <span className="block text-[0.68rem] font-bold tracking-[0.22em] text-brand-700">
          SOLUTIONS
        </span>
      </span>
    </Link>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  // Lock body scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Logo />

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {/* Services dropdown */}
          <div
            ref={dropRef}
            className="relative"
            onMouseEnter={() => setDropOpen(true)}
            onMouseLeave={() => setDropOpen(false)}
            onFocus={() => setDropOpen(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropOpen(false);
            }}
          >
            <Link
              href="/services"
              aria-haspopup="true"
              aria-expanded={dropOpen}
              className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] font-semibold text-brand-950 transition hover:bg-brand-50 hover:text-brand-700"
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${dropOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </Link>

            {dropOpen ? (
              <div className="absolute left-1/2 top-full z-50 w-[40rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3">
                <div className="grid grid-cols-3 gap-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-xl shadow-brand-950/10">
                  {CATEGORIES.map((cat) => (
                    <div key={cat}>
                      <p className="eyebrow mb-2 px-2 text-[0.7rem] text-brand-600">
                        {cat}
                      </p>
                      <ul className="space-y-0.5">
                        {SERVICES.filter((s) => s.category === cat).map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              className="group flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-brand-50 hover:text-brand-800"
                            >
                              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand-100 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                                <ServiceIcon slug={s.slug} className="h-4 w-4" />
                              </span>
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {PAGES.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className={`rounded-full px-3.5 py-2 text-[0.95rem] font-semibold transition hover:bg-brand-50 hover:text-brand-700 ${
                pathname.startsWith(page.href) ? "text-brand-700" : "text-brand-950"
              }`}
            >
              {page.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-bold text-brand-800 transition hover:bg-brand-50 hover:text-brand-700"
          >
            <Phone className="h-4.5 w-4.5" aria-hidden="true" />
            {BUSINESS.phone}
          </a>
          <Link href="/contact" className="btn btn-accent px-5 py-2.5 text-[0.95rem]">
            <CalendarCheck className="h-4.5 w-4.5" aria-hidden="true" />
            Schedule Service
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-950 transition hover:bg-brand-50 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>
      </header>

      {/* Mobile menu — rendered OUTSIDE the header so the header's
          backdrop-filter does not become a containing block for fixed. */}
      {menuOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-30 overflow-y-auto bg-white pt-20 lg:hidden"
        >
          <nav className="container-x flex flex-col gap-6 py-6 pb-32" aria-label="Mobile navigation">
            {/* Always-visible call + schedule */}
            <div className="grid grid-cols-1 gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="btn btn-accent w-full"
                onClick={() => setMenuOpen(false)}
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {BUSINESS.phone}
              </a>
              <Link
                href="/contact"
                className="btn btn-brand w-full"
                onClick={() => setMenuOpen(false)}
              >
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Schedule Service
              </Link>
            </div>

            {/* Services accordion */}
            <div>
              <p className="eyebrow mb-2 text-brand-600">Services</p>
              {CATEGORIES.map((cat) => {
                const items = SERVICES.filter((s) => s.category === cat);
                const isOpen = openGroup === cat;
                return (
                  <div key={cat} className="border-b border-brand-100 last:border-0">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-3 text-left font-semibold text-brand-950"
                      aria-expanded={isOpen}
                      onClick={() => setOpenGroup(isOpen ? null : cat)}
                    >
                      {cat}
                      <ChevronDown
                        className={`h-4 w-4 text-brand-700 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <ul className="pb-3">
                        {items.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-slate-700 transition hover:bg-brand-50"
                              onClick={() => setMenuOpen(false)}
                            >
                              {s.name}
                              <ChevronRight className="h-4 w-4 text-brand-600" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                );
              })}
              <Link
                href="/services"
                className="flex items-center justify-between py-3 font-semibold text-brand-700"
                onClick={() => setMenuOpen(false)}
              >
                All Services
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Pages */}
            <div>
              <p className="eyebrow mb-2 text-brand-600">Company</p>
              <ul className="divide-y divide-brand-100">
                {PAGES.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="flex items-center justify-between py-3 font-semibold text-brand-950"
                      onClick={() => setMenuOpen(false)}
                    >
                      {page.label}
                      <ChevronRight className="h-4 w-4 text-brand-600" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
