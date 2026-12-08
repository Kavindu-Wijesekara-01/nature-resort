import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Cormorant_Garamond, Dancing_Script } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { site } from "@/data/site";
import { pic } from "@/data/gallery";

// Editorial serif for headings.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Script accent, used only for the hero title.
const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-dancing",
  display: "swap",
});

const manrope = localFont({
  src: [{ path: "./fonts/manrope-latin-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const ogImage = pic(46);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Nature Resort | Garden rooms in Dambulla, Sri Lanka",
    template: "%s | The Nature Resort, Dambulla",
  },
  description: site.description,
  keywords: [
    "The Nature Resort Dambulla",
    "Dambulla hotel",
    "Sigiriya accommodation",
    "Dambulla Cave Temple hotel",
    "Cultural Triangle Sri Lanka",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    title: "The Nature Resort | Garden rooms in Dambulla, Sri Lanka",
    description: site.description,
    images: [{ url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: ogImage.alt }],
  },
  twitter: { card: "summary_large_image", images: [ogImage.src] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0f0f0e",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: [46, 100, 97].map((n) => `${site.url}${pic(n).src}`),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Aluthwaththa",
    addressLocality: "Dambulla",
    postalCode: "21100",
    addressRegion: site.district,
    addressCountry: "LK",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.coordinates.lat, longitude: site.coordinates.lng },
  checkinTime: "12:00",
  checkoutTime: "10:00",
  priceRange: "LKR 7,819+",
  petsAllowed: true,
  numberOfRooms: 3,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating,
    bestRating: 10,
    reviewCount: site.reviewCount,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dancing.variable} ${manrope.variable}`}>
      <body className="min-h-screen font-sans">
        <a
          href="#main"
          className="sr-only z-[100] rounded-sm bg-charcoal px-5 py-3 text-sm text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
