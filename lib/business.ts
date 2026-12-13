/**
 * Real business facts for Cool Comfort Solutions.
 * Source: the business itself (https://www.coolcomfortsolutions.com).
 * Do not invent or alter these values.
 */

export const SITE_URL = "https://www.coolcomfortsolutions.com";

export const BUSINESS = {
  name: "Cool Comfort Solutions",
  shortName: "Cool Comfort",
  tagline: "Creating clean and comfortable environments, one customer at a time.",
  phone: "(832) 779-2665",
  phoneHref: "tel:+18327792665",
  street: "6345 Garth Rd., Suite 110-280",
  city: "Baytown",
  state: "TX",
  zip: "77521",
  license: "TACLA53620E",
  since: 2014,
  brands: ["Trane", "Honeywell"],
  google: { rating: "5/5", count: 175 },
  nearbyNow: { rating: "5.0/5", count: 42 },
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 8:00 PM" },
    { days: "Saturday", time: "8:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  sameAs: [
    "https://www.facebook.com/CoolComfortSolutions",
    "https://www.nearbynow.co/profile/air-conditioning/cool-comfort-solutions",
    "https://www.yelp.com/biz/cool-comfort-solutions-baytown",
  ],
} as const;

export const FULL_ADDRESS = `${BUSINESS.street}, ${BUSINESS.city}, ${BUSINESS.state} ${BUSINESS.zip}`;

/** Google Maps links (official Maps URLs API format — no key required). */
export const MAPS = {
  reviews:
    "https://www.google.com/maps/search/?api=1&query=Cool%20Comfort%20Solutions%2C%206345%20Garth%20Rd%2C%20Baytown%2C%20TX%2077521",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=6345%20Garth%20Rd%2C%20Suite%20110-280%2C%20Baytown%2C%20TX%2077521",
  embed: "https://www.google.com/maps?q=6345%20Garth%20Rd%2C%20Baytown%2C%20TX%2077521&output=embed",
} as const;

/** Cities served (Texas). */
export const SERVICE_CITIES = [
  "Anahuac",
  "Bacliff",
  "Baytown",
  "Channelview",
  "Crosby",
  "Dayton",
  "Deer Park",
  "Dickinson",
  "Friendswood",
  "Galena Park",
  "Highlands",
  "Houston",
  "Kemah",
  "Kingwood",
  "La Porte",
  "League City",
  "Mont Belvieu",
  "Pasadena",
  "Pearland",
  "Seabrook",
  "South Houston",
  "Wallisville",
  "Webster",
] as const;

export type ServiceCity = (typeof SERVICE_CITIES)[number];
