import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

/**
 * Slim, high-contrast bar above the header. Keeps the emergency / after-hours
 * promise visible on every page.
 */
export default function EmergencyBanner() {
  return (
    <div className="bg-brand-950 text-white">
      <div className="container-x flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-sm">
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
        </span>
        <p className="font-medium text-brand-100">
          <span className="hidden sm:inline">
            Emergency service available — we’re reachable after hours.
          </span>
          <span className="sm:hidden">Emergency service available.</span>
        </p>
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center gap-1 font-bold text-white underline decoration-accent-500 decoration-2 underline-offset-2 hover:decoration-accent-400"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          {BUSINESS.phone}
        </a>
      </div>
    </div>
  );
}
