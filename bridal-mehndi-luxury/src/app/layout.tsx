import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Poppins } from "next/font/google";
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
  metadataBase: new URL("https://anjaliartist.example"),
  title: { default: "Anjali Artist — Bridal Mehndi Artist in Howrah", template: "%s · Anjali Artist" },
  description: "Bridal, Arabic, traditional aur custom mehndi designs by Anjali Artist in A.C Market, Howrah. Home service available in Howrah and nearby Kolkata.",
  keywords: ["mehndi artist Howrah", "bridal mehndi artist Howrah", "mehndi artist Kolkata", "Arabic mehndi", "home service mehndi Howrah"],
  openGraph: {
    title: "Anjali Artist — Mehndi jo kahe aapki kahaani",
    description: "Beautiful bridal and custom mehndi designs in Howrah.",
    type: "website",
    images: [{ url: "/images/hero-mehndi.png", width: 1632, height: 1088 }],
  },
  twitter: { card: "summary_large_image", title: "Anjali Artist", description: "Bridal Mehndi Artist in Howrah" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${poppins.variable} ${manrope.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BeautySalon",
          name: "Anjali Artist",
          description: "Bridal and custom mehndi artist in Howrah",
          telephone: "+91-70039-61589",
          email: "anjalirai2229@gmail.com",
          address: { "@type": "PostalAddress", streetAddress: "A.C Market", addressLocality: "Howrah", postalCode: "711101", addressRegion: "West Bengal", addressCountry: "IN" },
          areaServed: ["Howrah", "Kolkata"],
          priceRange: "₹₹",
        }) }} />
      </body>
    </html>
  );
}
