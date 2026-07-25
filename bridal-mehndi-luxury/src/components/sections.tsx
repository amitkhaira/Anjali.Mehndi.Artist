"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Award, Camera, Clock3, Heart, MapPin, Minus, Play, Plus, Quote, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { faqs, instagram, packages, services, stories } from "@/lib/data";
import { Motif, Reveal, SectionTitle } from "./experience-shell";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const magnetic = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from(".hero-copy > *", { y: 80, opacity: 0, duration: 1.2, stagger: 0.12, delay: 1.5, ease: "power4.out" });
      gsap.to(".hero-media", { scale: 1.1, yPercent: 8, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1.1 } });
      gsap.to(".hero-motif", { yPercent: -25, rotate: 12, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1 } });
    }, root);
    const button = magnetic.current;
    const attract = (event: PointerEvent) => {
      if (!button || event.pointerType === "touch") return;
      const bounds = button.getBoundingClientRect();
      gsap.to(button, { x: (event.clientX - bounds.left - bounds.width / 2) * .18, y: (event.clientY - bounds.top - bounds.height / 2) * .18, duration: .35 });
    };
    const release = () => gsap.to(button, { x: 0, y: 0, duration: .7, ease: "elastic.out(1, .35)" });
    button?.addEventListener("pointermove", attract);
    button?.addEventListener("pointerleave", release);
    return () => {
      context.revert();
      button?.removeEventListener("pointermove", attract);
      button?.removeEventListener("pointerleave", release);
    };
  }, []);
  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-media">
        <Image src="/images/hero-mehndi.png" alt="Intricate bridal mehndi design by Anjali Artist Howrah" fill priority sizes="100vw" />
      </div>
      <div className="hero-wash" />
      <Motif className="hero-motif motif-line" />
      <div className="hero-side-note">BRIDAL · ARABIC · TRADITIONAL · HOME SERVICE</div>
      <div className="hero-copy">
        <span className="hero-kicker">ANJALI ARTIST · HOWRAH</span>
        <h1>Mehndi jo kahe<br /><em>aapki kahaani.</em></h1>
        <p>Bridal, Arabic aur custom mehndi designs—har line pyaar se, sirf aapke special day ke liye.</p>
        <div className="hero-actions">
          <Link className="primary-cta" href="#book" ref={magnetic}><span>Apni date book karein</span><ArrowRight /></Link>
          <Link className="text-link" href="#portfolio">Mehndi designs dekhein <span>↘</span></Link>
        </div>
      </div>
      <div className="hero-scroll"><span>AUR DEKHEIN</span><i /></div>
      <div className="hero-caption"><span>Visit us</span><strong>A.C Market · Howrah</strong></div>
    </section>
  );
}

export function Trust() {
  const highlights = [
    ["Bridal", "Custom storytelling"],
    ["Arabic", "Elegant floral work"],
    ["Home", "Service available"],
    ["Howrah", "A.C Market · 711101"],
  ] as const;
  return (
    <section className="trust">
      <div className="trust-note"><Motif className="tiny-motif" /><p>Howrah ki brides ka<br /><em>trusted choice.</em></p></div>
      <div className="stats">
        {highlights.map(([value, label]) => <div className="stat" key={label}><span>{value}</span><small>{label}</small></div>)}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="services section-pad" id="services">
      <SectionTitle eyebrow="Hamari services" title={<>Har occasion ke liye<br /><em>perfect mehndi.</em></>} text="Bridal se festival tak—design, timing aur budget ke according ek beautiful experience." />
      <div className="service-list">
        {services.map((service) => (
          <Reveal className="service-row" key={service.number}>
            <span>{service.number}</span><h3>{service.title}</h3><p>{service.text}</p><small>{service.note}</small><i><ArrowRight /></i>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function BrideStories() {
  const [index, setIndex] = useState(0);
  const story = stories[index];
  return (
    <section className="stories" id="stories">
      <div className="story-image">
        <AnimatePresence mode="wait"><motion.div key={story.image} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}><Image src={story.image} alt={`${story.bride} bridal mehndi design`} fill sizes="(max-width: 900px) 100vw, 55vw" /></motion.div></AnimatePresence>
        <button aria-label="Play bride film"><Play fill="currentColor" /><span>Watch their story</span></button>
      </div>
      <div className="story-copy">
        <span className="eyebrow"><i />Hamari brides</span><Quote />
        <AnimatePresence mode="wait"><motion.div key={index} initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
          <blockquote>“{story.quote}”</blockquote><p>{story.story}</p><div className="story-person"><strong>{story.bride}</strong><span>{story.place}</span></div>
        </motion.div></AnimatePresence>
        <div className="story-nav"><span>0{index + 1} / 0{stories.length}</span><div><button onClick={() => setIndex((index - 1 + stories.length) % stories.length)} aria-label="Previous story"><ArrowLeft /></button><button onClick={() => setIndex((index + 1) % stories.length)} aria-label="Next story"><ArrowRight /></button></div></div>
      </div>
    </section>
  );
}

export function Atelier() {
  return (
    <section className="atelier section-pad" id="atelier">
      <div className="atelier-heading"><span className="eyebrow"><i />Meet the artist</span><h2>“Mehndi kuch din rehti hai,<br /><em>yaadein hamesha.”</em></h2></div>
      <div className="atelier-grid">
        <div className="atelier-portrait"><Image src="/images/about-artist.png" alt="Mehndi artist applying a detailed floral design" fill sizes="(max-width: 800px) 100vw, 45vw" /><span>Anjali Artist<br />Bridal mehndi specialist</span></div>
        <div className="atelier-copy">
          <p className="lead">Anjali ke liye mehndi sirf design nahi—har bride ki <em>personal kahaani</em> hai.</p>
          <p>Traditional Indian motifs se lekar modern Arabic patterns tak, har design bride ke outfit, choice aur occasion ko dhyaan mein rakhkar banaya jata hai. Fresh cones, clean application aur friendly service—taaki aap apne special day ko peacefully enjoy kar sakein.</p>
          <div className="signature">Anjali</div>
          <div className="timeline">
            <div><span>STYLE</span><p>Bridal, Arabic, Indo-Arabic & traditional designs</p></div>
            <div><span>CARE</span><p>Fresh natural cones aur proper hygiene</p></div>
            <div><span>PLACE</span><p>A.C Market, Howrah — 711101</p></div>
            <div><span>TRAVEL</span><p>Howrah aur nearby Kolkata home service</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Recognition() {
  const items = [["FRESH CONES", "Natural & skin-friendly"], ["CUSTOM DESIGNS", "Aapki choice, aapki story"], ["HOME SERVICE", "Howrah & nearby Kolkata"], ["BRIDAL EXPERT", "Fine details, clean finish"], ["GUEST TEAM", "Events of every size"]];
  return (
    <section className="recognition">
      <div className="recognition-title"><Award /><span>Anjali promise</span><p>Beautiful design ke saath comfort, cleanliness aur ek warm local service.</p></div>
      <div className="recognition-track">{[...items, ...items].map(([name, note], i) => <div key={`${name}-${i}`}><strong>{name}</strong><span>{note}</span></div>)}</div>
    </section>
  );
}

export function InstagramGallery() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" });
  return (
    <section className="instagram-section section-pad" id="instagram">
      <div className="instagram-head"><SectionTitle eyebrow="Latest designs" title={<>Mehndi ki<br /><em>fresh inspiration.</em></>} /><span className="profile-pending"><Camera /> Design diary</span></div>
      <div className="insta-viewport" ref={emblaRef}><div className="insta-track">
        {instagram.map((image, i) => <div className="insta-card" key={image}><Image src={image} alt={`Anjali Artist mehndi design ${i + 1}`} fill sizes="(max-width: 700px) 75vw, 30vw" /><span>{i % 2 ? <Heart /> : <Play fill="currentColor" />}<small>{i % 2 ? "Loved design" : "Design dekhein"}</small></span><i>0{i + 1}</i></div>)}
      </div></div>
    </section>
  );
}

export function Pricing() {
  return (
    <section className="pricing section-pad">
      <SectionTitle eyebrow="Bridal packages" title={<>Aapke dream look ka<br /><em>perfect package.</em></>} text="Final price design ki detail, coverage, location aur guest count par depend karega. Pehle consultation bilkul easy hai." />
      <div className="price-grid">
        {packages.map((item) => <Reveal className={`price-card ${item.featured ? "featured" : ""}`} key={item.name}>
          {item.featured && <span className="price-ribbon">Sabse popular</span>}<small>ANJALI / {item.name}</small><h3>{item.name}</h3><p>{item.desc}</p><strong>{item.price}</strong><ul>{item.features.map((feature) => <li key={feature}><Star fill="currentColor" />{feature}</li>)}</ul><a href="#book">Price confirm karein <ArrowRight /></a>
        </Reveal>)}
      </div>
    </section>
  );
}

export function ServiceArea() {
  return (
    <section className="service-area section-pad" aria-labelledby="service-area-title">
      <div className="service-area-heading">
        <span className="eyebrow"><i />Howrah & nearby Kolkata</span>
        <h2 id="service-area-title">Bridal mehndi artist<br /><em>aapke paas.</em></h2>
      </div>
      <div className="service-area-copy">
        <p className="lead">Anjali Artist A.C Market, Howrah — 711101 mein based hain aur Howrah ke saath nearby Kolkata areas mein mehndi home service provide karti hain.</p>
        <p>Bridal mehndi, engagement, Arabic, traditional, festival aur guest mehndi ke liye design aapke occasion, coverage aur budget ke according plan hota hai. Home-service availability aur travel charges location par depend karte hain.</p>
        <div className="service-area-actions">
          <a href="tel:+916290855062">Call: +91 62908 55062 <ArrowRight /></a>
          <a href="mailto:anjalirai2229@gmail.com">Email enquiry <ArrowRight /></a>
          <a href="https://maps.google.com/?q=A.C+Market+Howrah+711101" target="_blank" rel="noreferrer">A.C Market on Maps <MapPin /></a>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq section-pad">
      <div className="faq-title"><SectionTitle eyebrow="Aapke questions" title={<>Booking se pehle<br /><em>sab clear kar lein.</em></>} /></div>
      <div className="faq-list">{faqs.map(([question, answer], i) => <div className={`faq-item ${open === i ? "open" : ""}`} key={question}><button onClick={() => setOpen(open === i ? -1 : i)}><span>0{i + 1}</span><strong>{question}</strong>{open === i ? <Minus /> : <Plus />}</button><AnimatePresence>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{answer}</p></motion.div>}</AnimatePresence></div>)}</div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <Motif className="footer-motif" />
      <div className="footer-top"><span className="eyebrow"><i />A.C Market · Howrah — 711101</span><h2>Aapki shaadi, aapki story,<br /><em>aapki perfect mehndi.</em></h2><Link href="#book">Date book karein <ArrowRight /></Link></div>
      <div className="footer-grid">
        <div><strong>ANJALI</strong><span>Mehndi Artist</span><p>Bridal, Arabic aur custom mehndi designs—Howrah se, dil se.</p></div>
        <div><small>VISIT</small><p><MapPin />A.C Market<br />Howrah — 711101</p><a href="https://maps.google.com/?q=A.C+Market+Howrah+711101" target="_blank" rel="noreferrer">Google Maps par dekhein ↗</a></div>
        <div><small>CONTACT</small><a href="mailto:anjalirai2229@gmail.com">anjalirai2229@gmail.com</a><a href="tel:+916290855062">+91 62908 55062</a><p><Clock3 />Visit by prior appointment</p></div>
        <div><small>SOCIAL</small><p>Official profiles coming soon.</p></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Anjali Artist</span><span>Privacy · Terms</span><span>Har design pyaar se banaya gaya.</span></div>
    </footer>
  );
}
