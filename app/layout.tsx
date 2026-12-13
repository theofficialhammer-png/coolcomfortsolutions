import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/business";
import { hvacBusinessSchema } from "@/lib/schema";
import EmergencyBanner from "@/components/EmergencyBanner";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileCTABar from "@/components/MobileCTABar";
import JsonLd from "@/components/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cool Comfort Solutions | AC & Heating Services in Baytown, TX",
    template: "%s | Cool Comfort Solutions",
  },
  description:
    "Licensed HVAC contractor serving the Baytown, TX area since 2014. AC & furnace repair, replacement, and maintenance — 5/5 stars from about 175 Google reviews. Emergency service available. Call (832) 779-2665.",
  keywords: [
    "HVAC Baytown TX",
    "AC repair Baytown",
    "furnace repair Baytown",
    "air conditioning replacement",
    "heat pumps Baytown",
    "ductless mini-splits",
    "indoor air quality",
    "Cool Comfort Solutions",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Cool Comfort Solutions",
    locale: "en_US",
    url: "/",
    title: "Cool Comfort Solutions | AC & Heating Services in Baytown, TX",
    description:
      "Creating clean and comfortable environments, one customer at a time. Licensed HVAC contractor serving the Baytown area since 2014 — emergency service available.",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0369a1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      // The "js" class added by the inline script below modifies className
      // before hydration — suppress the (expected) attribute mismatch.
      suppressHydrationWarning
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-ink">
        {/* Marks JS availability before paint (used by scroll-reveal CSS only) */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-950 focus:px-4 focus:py-2.5 focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd data={hvacBusinessSchema()} />
        <EmergencyBanner />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileCTABar />
      </body>
    </html>
  );
}
