import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Anjali Artist — Bridal Mehndi Artist in Howrah",
    short_name: "Anjali Artist",
    description:
      "Bridal, Arabic and custom mehndi services in Howrah and nearby Kolkata.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff9f4",
    theme_color: "#6e3b2a",
    categories: ["beauty", "lifestyle", "weddings"],
    icons: [{
      src: "/icon.svg",
      sizes: "any",
      type: "image/svg+xml",
    }],
  };
}
