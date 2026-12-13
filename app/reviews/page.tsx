import type { Metadata } from "next";
import { ExternalLink, Phone, Quote } from "lucide-react";
import { BUSINESS, MAPS } from "@/lib/business";
import { REVIEWS } from "@/lib/reviews";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import StarRating from "@/components/StarRating";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Reviews | 5/5 From ~175 Google Reviews",
  description:
    "Cool Comfort Solutions is rated 5/5 from about 175 Google reviews and 5.0/5 from about 42 Nearby Now reviews. See what Baytown-area homeowners say about our HVAC service.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Customer Feedback"
        title="5/5 stars — and we owe it to customers like you"
        lead="By putting clients first, we've gained a reputation as the go-to HVAC company in Baytown. All reviews below are real, public Google reviews from our customers."
        crumbs={[{ label: "Reviews" }]}
      />

      {/* Rating summary */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal>
              <div className="card flex h-full flex-col items-center gap-3 p-8 text-center">
                <p className="eyebrow text-brand-700">Google Reviews</p>
                <p className="font-display text-6xl font-extrabold text-brand-950">
                  {BUSINESS.google.rating}
                </p>
                <StarRating className="justify-center" />
                <p className="text-slate-600">
                  From about {BUSINESS.google.count} Google reviews
                </p>
                <a
                  href={MAPS.reviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline mt-2"
                >
                  See All Reviews
                  <ExternalLink className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="card flex h-full flex-col items-center gap-3 p-8 text-center">
                <p className="eyebrow text-brand-700">Nearby Now Reviews</p>
                <p className="font-display text-6xl font-extrabold text-brand-950">
                  {BUSINESS.nearbyNow.rating}
                </p>
                <StarRating className="justify-center" />
                <p className="text-slate-600">
                  From {BUSINESS.nearbyNow.count} Nearby Now reviews
                </p>
                <a
                  href="https://www.nearbynow.co/profile/air-conditioning/cool-comfort-solutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline mt-2"
                >
                  See All Reviews
                  <ExternalLink className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonial cards */}
      <section className="bg-brand-50/60 py-14 sm:py-20">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((review, i) => (
              <Reveal key={review.name} delay={(i % 3) * 80}>
                <figure className="card flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <Quote className="h-6 w-6 text-brand-300" aria-hidden="true" />
                    <StarRating />
                  </div>
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
                    “{review.text}”
                  </blockquote>
                  <figcaption className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-display font-bold text-brand-800"
                      aria-hidden="true"
                    >
                      {review.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-bold text-brand-950">
                        {review.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        {review.source} review
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <p className="mx-auto max-w-xl text-slate-600">
              Ready to join our family of long-time customers? We’d love to
              earn your five-star review, too.
            </p>
            <a href={BUSINESS.phoneHref} className="btn btn-accent mt-5">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {BUSINESS.phone}
            </a>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
