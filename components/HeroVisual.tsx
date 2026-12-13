import { CalendarCheck, Droplets, Flame, Snowflake, Wind } from "lucide-react";

/**
 * Home hero visual: a stylized "home comfort" panel built entirely with
 * Tailwind + inline SVG — fast (no image payload), crisp on all screens.
 * All decorative elements are aria-hidden; values shown are illustrative.
 */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Backdrop blob */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-brand-300/50 via-brand-200/30 to-transparent blur-2xl"
        aria-hidden="true"
      />

      {/* Main comfort panel */}
      <div className="relative rounded-3xl bg-white p-6 shadow-2xl shadow-brand-950/15 ring-1 ring-brand-100 sm:p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <Snowflake className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display font-bold text-brand-950">Cooling</p>
              <p className="text-sm text-slate-500">Whole-home system</p>
            </div>
          </div>
          <span className="chip bg-brand-50 text-brand-800 ring-1 ring-brand-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            On
          </span>
        </div>

        {/* Temperature dial */}
        <div className="mt-6 flex items-center justify-center">
          <div className="relative">
            <svg viewBox="0 0 200 116" className="h-28 w-48" aria-hidden="true">
              <defs>
                <linearGradient id="hero-gauge" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="55%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#0c4a6e" />
                </linearGradient>
              </defs>
              <path
                d="M18 104 A 82 82 0 0 1 182 104"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M18 104 A 82 82 0 0 1 148 32"
                fill="none"
                stroke="url(#hero-gauge)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <circle cx="148" cy="32" r="9" fill="#082f49" />
              <circle cx="148" cy="32" r="4" fill="#ffffff" />
            </svg>
            <div className="absolute inset-x-0 bottom-0 text-center">
              <p className="font-display text-5xl font-extrabold tracking-tight text-brand-950">
                72°
              </p>
              <p className="text-sm font-medium text-slate-500">Your comfort zone</p>
            </div>
          </div>
        </div>

        {/* Status chips */}
        <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2.5 rounded-xl bg-brand-50 px-3.5 py-3 ring-1 ring-brand-100">
            <Droplets className="h-4.5 w-4.5 text-brand-600" aria-hidden="true" />
            <div>
              <p className="font-semibold text-brand-950">Humidity</p>
              <p className="text-slate-500">Balanced</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl bg-brand-50 px-3.5 py-3 ring-1 ring-brand-100">
            <Wind className="h-4.5 w-4.5 text-brand-600" aria-hidden="true" />
            <div>
              <p className="font-semibold text-brand-950">Air quality</p>
              <p className="text-slate-500">Clean</p>
            </div>
          </div>
        </div>

        {/* Heating + maintenance status row */}
        <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2.5 rounded-xl bg-accent-50 px-3.5 py-3 ring-1 ring-accent-200">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-100 text-accent-800">
              <Flame className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-brand-950">Heating ready</p>
              <p className="text-slate-500">Furnace checked</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl bg-brand-50 px-3.5 py-3 ring-1 ring-brand-100">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
              <CalendarCheck className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-brand-950">Priority service</p>
              <p className="text-slate-500">Maintenance members</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
