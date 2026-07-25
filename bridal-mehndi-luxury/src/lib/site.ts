const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const siteUrl = configuredUrl.replace(/\/$/, "");

export const business = {
  name: "Anjali Artist",
  legalName: "Anjali Artist",
  description:
    "Bridal, Arabic, traditional and custom mehndi artist serving Howrah and nearby Kolkata with studio appointments and home service.",
  shortDescription:
    "Bridal and custom mehndi artist in Howrah, West Bengal.",
  phoneDisplay: "+91 62908 55062",
  phone: "+916290855062",
  email: "anjalirai2229@gmail.com",
  address: {
    street: "A.C Market",
    locality: "Howrah",
    region: "West Bengal",
    postalCode: "711101",
    country: "IN",
  },
  serviceAreas: ["Howrah", "Kolkata"],
  locale: "en_IN",
  language: "en-IN",
  currency: "INR",
} as const;

export const absoluteUrl = (path = "/") =>
  new URL(path, `${siteUrl}/`).toString();
