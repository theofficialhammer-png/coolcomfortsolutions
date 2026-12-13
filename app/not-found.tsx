import Link from "next/link";
import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-x flex flex-col items-center py-24 text-center sm:py-32">
      <p className="eyebrow text-brand-700">404</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-brand-950 sm:text-5xl">
        This page has gone missing
      </h1>
      <p className="mt-4 max-w-lg text-lg text-slate-600">
        The page you’re looking for doesn’t exist or has moved. Let’s get you
        back to comfortable.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-brand">
          Back to Home
        </Link>
        <a href={BUSINESS.phoneHref} className="btn btn-accent">
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call {BUSINESS.phone}
        </a>
      </div>
      <p className="mt-6 text-sm text-slate-500">
        Or browse our{" "}
        <Link href="/services" className="font-semibold text-brand-700 hover:underline">
          services
        </Link>{" "}
        to find what you need.
      </p>
    </section>
  );
}
