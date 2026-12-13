import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

/**
 * Sticky bottom conversion bar — mobile only. Click-to-call is the primary
 * action for mobile HVAC traffic, so it is always one tap away.
 */
export default function MobileCTABar() {
  return (
    <>
      {/* Spacer so the fixed bar never covers page content */}
      <div className="h-[4.75rem] lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <div className="grid grid-cols-2 gap-2 border-t border-brand-100 bg-white/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(8,47,73,0.25)] backdrop-blur">
          <a
            href={BUSINESS.phoneHref}
            className="btn btn-accent whitespace-nowrap px-4 py-3 text-[0.95rem]"
            aria-label={`Call Cool Comfort Solutions now at ${BUSINESS.phone}`}
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call Now
          </a>
          <Link
            href="/contact"
            className="btn btn-brand whitespace-nowrap px-4 py-3 text-[0.95rem]"
          >
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            Schedule Service
          </Link>
        </div>
      </div>
    </>
  );
}
