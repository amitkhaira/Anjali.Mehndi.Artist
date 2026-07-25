import { Booking } from "@/components/booking";
import { StyleConcierge } from "@/components/concierge";
import { ExperienceShell } from "@/components/experience-shell";
import { Portfolio, Transformation } from "@/components/portfolio";
import { Atelier, BrideStories, FAQ, Footer, Hero, InstagramGallery, Pricing, Recognition, ServiceArea, Services, Trust } from "@/components/sections";

export default function Home() {
  return (
    <ExperienceShell>
      <main>
        <Hero />
        <Trust />
        <Portfolio />
        <Transformation />
        <Services />
        <BrideStories />
        <Atelier />
        <Recognition />
        <StyleConcierge />
        <InstagramGallery />
        <Pricing />
        <ServiceArea />
        <Booking />
        <FAQ />
      </main>
      <Footer />
    </ExperienceShell>
  );
}
