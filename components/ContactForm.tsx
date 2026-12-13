"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const SERVICE_OPTIONS = [
  "AC Repair",
  "AC Replacement & Installation",
  "AC Maintenance / Tune-Up",
  "Furnace Repair",
  "Furnace Replacement",
  "Furnace Maintenance",
  "Heat Pump Service",
  "Ductless Mini-Split",
  "Thermostat Service",
  "Indoor Air Quality",
  "Maintenance Plan",
  "Financing Question",
  "Something else",
];

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      firstName: String(data.get("firstName") ?? "").trim(),
      lastName: String(data.get("lastName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      service: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? "").trim(),
    };

    if (!payload.firstName || !payload.lastName || !payload.phone || !payload.message) {
      setStatus("error");
      setError("Please fill in the required fields.");
      return;
    }

    setStatus("submitting");
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Submission failed.");
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError(
        `There was a problem with your submission. Please try again or call us at ${BUSINESS.phone}.`
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className="card flex flex-col items-center gap-4 p-8 text-center sm:p-12"
        role="status"
      >
        <CheckCircle2 className="h-14 w-14 text-emerald-600" aria-hidden="true" />
        <h2 className="font-display text-2xl font-extrabold text-brand-950">
          Thank you for your submission
        </h2>
        <p className="max-w-md text-slate-600">
          We’ve received your request and will reach out shortly. Need service
          sooner? Call us at{" "}
          <a href={BUSINESS.phoneHref} className="font-bold text-brand-700 hover:underline">
            {BUSINESS.phone}
          </a>
          .
        </p>
        <button
          type="button"
          className="btn btn-outline mt-2"
          onClick={() => setStatus("idle")}
        >
          Send another request
        </button>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/30 focus:outline-none";
  const labelCls = "mb-1.5 block text-sm font-semibold text-brand-950";

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={labelCls}>
            First name <span className="text-accent-700">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            className={inputCls}
            placeholder="Jordan"
          />
        </div>
        <div>
          <label htmlFor="lastName" className={labelCls}>
            Last name <span className="text-accent-700">*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            required
            className={inputCls}
            placeholder="Taylor"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            Email address <span className="text-accent-700">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputCls}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>
            Phone number <span className="text-accent-700">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            className={inputCls}
            placeholder="(832) 555-0123"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className={labelCls}>
            How can we help you?
          </label>
          <select id="service" name="service" className={inputCls} defaultValue={SERVICE_OPTIONS[0]}>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelCls}>
            Tell us more <span className="text-accent-700">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            className={inputCls}
            placeholder="What's going on with your system? The more detail, the better we can help."
          />
        </div>
      </div>

      {status === "error" && error ? (
        <p
          className="mt-5 flex items-start gap-2 rounded-xl bg-accent-50 px-4 py-3 text-sm font-medium text-accent-900 ring-1 ring-accent-200"
          role="alert"
        >
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-accent mt-6 w-full py-4 text-lg disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            Request Service
          </>
        )}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        By submitting this form, you are agreeing to receive SMS or email
        informational, appointment, and marketing messages from {BUSINESS.name}.
        Message frequency may vary. Standard message and data rates may apply.
        Reply STOP to opt out, or reply HELP for assistance. Prefer to talk?
        Call{" "}
        <a href={BUSINESS.phoneHref} className="font-semibold text-brand-700 hover:underline">
          {BUSINESS.phone}
        </a>
        .
      </p>
    </form>
  );
}
