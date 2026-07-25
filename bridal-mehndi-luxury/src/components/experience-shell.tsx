"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import Lenis from "lenis";
import { CalendarDays, Camera, Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/lib/data";

function Mark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand-mark" aria-label="Anjali Artist">
      <span className="brand-monogram">A</span>
      {!compact && <span className="brand-name">ANJALI <i>Mehndi Artist</i></span>}
    </span>
  );
}

export function Motif({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 180" fill="none" aria-hidden="true">
      <path d="M90 168C84 136 51 129 49 98c-2-26 20-37 41-62 21 25 43 36 41 62-2 31-35 38-41 70Z" />
      <path d="M90 144c-1-25-21-34-20-54 1-15 11-25 20-38 9 13 19 23 20 38 1 20-19 29-20 54Z" />
      <path d="M50 110c-24-4-35-19-38-37 19-1 35 6 45 22M130 110c24-4 35-19 38-37-19-1-35 6-45 22" />
      <circle cx="90" cy="90" r="7" />
      <path d="M90 36V10M78 27 66 11M102 27l12-16" />
    </svg>
  );
}

function Loader() {
  const [visible, setVisible] = useState(true);
  const shouldReduce = useReducedMotion();
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), shouldReduce ? 150 : 1800);
    return () => window.clearTimeout(timer);
  }, [shouldReduce]);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
        >
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="loader-inner">
            <Motif className="loader-motif" />
            <span>Anjali Artist</span>
            <small>MEHNDI · HOWRAH</small>
          </motion.div>
          <motion.div className="loader-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.35 }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Cursor() {
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    const move = (event: MouseEvent) => {
      gsap.to(cursor.current, { x: event.clientX, y: event.clientY, duration: 0.35, ease: "power3.out" });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div className="pointer-ring" ref={cursor}><span /></div>;
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
  };
  return (
    <>
      <header className="nav-shell">
        <Link href="#top" className="nav-logo"><Mark /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" onClick={toggleTheme} aria-label="Toggle dark mode">{dark ? <Sun /> : <Moon />}</button>
          <Link className="nav-book" href="#book">Reserve a date <span>↗</span></Link>
          <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
            <div className="mobile-menu-top"><Mark /><button onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
            <nav>
              {navItems.map(([label, href], index) => <Link onClick={() => setOpen(false)} key={href} href={href}><sup>0{index + 1}</sup>{label}</Link>)}
              <Link onClick={() => setOpen(false)} href="#book"><sup>06</sup>Reserve</Link>
            </nav>
            <div className="mobile-menu-foot"><span>A.C Market · Howrah · Home Service</span><Camera /></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileDock() {
  return (
    <nav className="mobile-dock" aria-label="Quick actions">
      <Link href="#portfolio"><span>✦</span>Work</Link>
      <Link href="#book" className="dock-main"><CalendarDays /><span>Book</span></Link>
      <a href="https://wa.me/917003961589" target="_blank" rel="noreferrer"><MessageCircle />WhatsApp</a>
    </nav>
  );
}

export function ExperienceShell({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    const month = new Date().getMonth();
    document.documentElement.dataset.season = month >= 8 && month <= 10 ? "festive" : "wedding";
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    const handleAnchorClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = anchor?.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, {
        offset: hash === "#top" ? 0 : -80,
        duration: 1.1,
      });
      window.history.pushState(null, "", hash);
    };
    let frame = 0;
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    document.addEventListener("click", handleAnchorClick, true);
    frame = requestAnimationFrame(raf);
    return () => {
      document.removeEventListener("click", handleAnchorClick, true);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
  return (
    <>
      <Loader />
      <Cursor />
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Navigation />
      {children}
      <a className="whatsapp-float" href="https://wa.me/917003961589?text=Hello%20Anjali%20di%2C%20mujhe%20mehndi%20booking%20ke%20baare%20mein%20baat%20karni%20hai." target="_blank" rel="noreferrer" aria-label="WhatsApp Anjali Artist"><MessageCircle /><span>WhatsApp pe baat karein</span></a>
      <MobileDock />
    </>
  );
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 42, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function SectionTitle({ eyebrow, title, text, light = false }: { eyebrow: string; title: React.ReactNode; text?: string; light?: boolean }) {
  return (
    <Reveal className={`section-title ${light ? "light" : ""}`}>
      <span className="eyebrow"><i />{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}
