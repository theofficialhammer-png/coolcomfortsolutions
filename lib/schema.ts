/**
 * schema.org JSON-LD builders (LocalBusiness / HVACBusiness, Service,
 * BreadcrumbList) using only real, verified business facts.
 */
import { BUSINESS, SERVICE_CITIES, SITE_URL } from "./business";
import type { Service } from "./services";

export function hvacBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    url: SITE_URL,
    telephone: "+1-832-779-2665",
    slogan: BUSINESS.tagline,
    foundingDate: String(BUSINESS.since),
    image: `${SITE_URL}/opengraph-image`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "6345 Garth Rd., Suite 110-280",
      addressLocality: "Baytown",
      addressRegion: "TX",
      postalCode: "77521",
      addressCountry: "US",
    },
    areaServed: SERVICE_CITIES.map((city) => ({
      "@type": "City",
      name: `${city}, TX`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "14:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      bestRating: "5",
      reviewCount: String(BUSINESS.google.count),
    },
    identifier: [
      {
        "@type": "PropertyValue",
        name: "Texas HVAC License",
        value: BUSINESS.license,
      },
    ],
    hasCredential: BUSINESS.license,
    sameAs: [...BUSINESS.sameAs],
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in Baytown, TX`,
    serviceType: service.name,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      "@type": "HVACBusiness",
      "@id": `${SITE_URL}/#business`,
      name: BUSINESS.name,
      telephone: "+1-832-779-2665",
      address: {
        "@type": "PostalAddress",
        streetAddress: "6345 Garth Rd., Suite 110-280",
        addressLocality: "Baytown",
        addressRegion: "TX",
        postalCode: "77521",
        addressCountry: "US",
      },
    },
    areaServed: SERVICE_CITIES.map((city) => ({
      "@type": "City",
      name: `${city}, TX`,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}
