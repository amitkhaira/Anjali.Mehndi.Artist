import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Poppins } from "next/font/google";
import { faqs, packages } from "@/lib/data";
import { absoluteUrl, business, siteUrl } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const manrope = Manrope({
  variable: "--font-button",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: business.name,
  title: {
    default: "Bridal Mehndi Artist in Howrah | Anjali Artist",
    template: `%s | ${business.name}`,
  },
  description:
    "Book Anjali Artist for bridal, Arabic and custom mehndi in Howrah. Studio at A.C Market, Howrah 711101, with home service across Howrah and nearby Kolkata.",
  keywords: [
    "mehndi artist in Howrah",
    "bridal mehndi artist Howrah",
    "best mehndi artist Howrah",
    "mehndi artist near me",
    "mehndi artist Kolkata",
    "Arabic mehndi Howrah",
    "bridal mehndi home service",
    "Anjali Artist Howrah",
  ],
  authors: [{ name: business.name, url: siteUrl }],
  creator: business.name,
  publisher: business.name,
  category: "Bridal Mehndi Services",
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "x-default": "/",
    },
    types: {
      "text/plain": "/llms.txt",
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌿</text></svg>',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  openGraph: {
    title: "Bridal Mehndi Artist in Howrah | Anjali Artist",
    description:
      "Bridal, Arabic and custom mehndi designs in Howrah, with home service available across Howrah and nearby Kolkata.",
    type: "website",
    url: "/",
    siteName: business.name,
    locale: business.locale,
    images: [{
      url: "/images/hero-mehndi.png",
      width: 1632,
      height: 1088,
      alt: "Detailed bridal mehndi design by Anjali Artist in Howrah",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bridal Mehndi Artist in Howrah | Anjali Artist",
    description: "Bridal, Arabic and custom mehndi with home service in Howrah.",
    images: ["/images/hero-mehndi.png"],
  },
  other: {
    "geo.region": "IN-WB",
    "geo.placename": "Howrah",
    ...(process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : {}),
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "LocalBusiness"],
    "@id": `${siteUrl}/#business`,
    name: business.name,
    legalName: business.legalName,
    url: siteUrl,
    image: absoluteUrl("/images/hero-mehndi.png"),
    description: business.description,
    telephone: business.phone,
    email: business.email,
    priceRange: "₹500–₹5,999",
    currenciesAccepted: business.currency,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    areaServed: business.serviceAreas.map((name) => ({
      "@type": "City",
      name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Bridal Mehndi Packages",
      itemListElement: packages.map((item) => ({
        "@type": "Offer",
        priceCurrency: business.currency,
        price: item.price.replace(/[^\d]/g, ""),
        itemOffered: {
          "@type": "Service",
          name: item.name,
          description: item.desc,
          provider: { "@id": `${siteUrl}/#business` },
          areaServed: business.serviceAreas.join(" and "),
        },
      })),
    },
    potentialAction: {
      "@type": "ReserveAction",
      target: `${siteUrl}/#book`,
      name: "Book a mehndi appointment",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: business.name,
    description: business.shortDescription,
    inLanguage: business.language,
    publisher: { "@id": `${siteUrl}/#business` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#anjali`,
    name: "Anjali",
    jobTitle: "Bridal Mehndi Artist",
    worksFor: { "@id": `${siteUrl}/#business` },
    knowsAbout: [
      "Bridal Mehndi",
      "Arabic Mehndi",
      "Traditional Mehndi",
      "Indo-Arabic Mehndi",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${poppins.variable} ${manrope.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
