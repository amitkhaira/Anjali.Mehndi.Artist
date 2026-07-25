"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { categories, portfolio, type PortfolioItem } from "@/lib/data";
import { SectionTitle } from "./experience-shell";

function Lightbox({ item, onClose, onStep }: { item: PortfolioItem; onClose: () => void; onStep: (direction: number) => void }) {
  const [zoom, setZoom] = useState(1);
  return (
    <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="lightbox-top"><span>ANJALI ARTIST / MEHNDI DESIGNS</span><button onClick={onClose} aria-label="Close preview"><X /></button></div>
      <motion.div className="lightbox-image" animate={{ scale: zoom }} transition={{ type: "spring", stiffness: 120, damping: 18 }}>
        <Image src={item.image} alt={item.title} fill sizes="90vw" priority />
      </motion.div>
      <div className="lightbox-caption"><div><small>{item.category}</small><h3>{item.title}</h3></div><span>Drag to discover every line</span></div>
      <div className="lightbox-controls">
        <button onClick={() => onStep(-1)} aria-label="Previous artwork"><ArrowLeft /></button>
        <button onClick={() => setZoom(zoom === 1 ? 1.7 : 1)} aria-label={zoom === 1 ? "Zoom in" : "Zoom out"}>{zoom === 1 ? <ZoomIn /> : <ZoomOut />}</button>
        <button onClick={() => onStep(1)} aria-label="Next artwork"><ArrowRight /></button>
      </div>
    </motion.div>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<PortfolioItem | null>(null);
  const items = useMemo(() => filter === "All" ? portfolio : portfolio.filter((item) => item.category === filter), [filter]);
  const step = (direction: number) => {
    if (!active) return;
    const index = portfolio.findIndex((item) => item.id === active.id);
    setActive(portfolio[(index + direction + portfolio.length) % portfolio.length]);
  };
  return (
    <section className="portfolio-section" id="portfolio">
      <div className="section-pad">
        <SectionTitle eyebrow="Mehndi design gallery" title={<>Har haath ke liye<br /><em>ek naya design.</em></>} text="Bridal, Arabic, traditional ya minimal—filter choose karein aur apna favourite look discover karein." />
        <div className="filter-row" role="group" aria-label="Filter portfolio">
          {categories.map((category) => <button className={filter === category ? "active" : ""} onClick={() => setFilter(category)} key={category}>{category}</button>)}
        </div>
        <motion.div layout className="masonry">
          <AnimatePresence mode="popLayout">
            {items.map((item, index) => (
              <motion.button
                layout
                className={`portfolio-card ${item.ratio}`}
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.5 }}
                onClick={() => setActive(item)}
              >
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 100vw, 33vw" />
                <span className="portfolio-index">0{index + 1}</span>
                <span className="portfolio-overlay"><small>{item.category}</small><strong>{item.title}</strong><i><Maximize2 /></i></span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>{active && <Lightbox item={active} onClose={() => setActive(null)} onStep={step} />}</AnimatePresence>
    </section>
  );
}

export function Transformation() {
  const [position, setPosition] = useState(52);
  return (
    <section className="transformation section-pad">
      <SectionTitle eyebrow="Choose your detail" title={<>Simple se bridal tak,<br /><em>look aap choose karein.</em></>} />
      <div className="compare-wrap">
        <div className="compare-labels"><span>Simple style</span><span>Full bridal style</span></div>
        <div className="compare">
          <Image src="/images/gallery-bridal-1.png" alt="Detailed full bridal mehndi design" fill sizes="(max-width: 640px) 100vw, 84vw" />
          <div className="compare-before" style={{ width: `${position}%` }}>
            <Image src="/images/gallery-simple-1.png" alt="Simple minimal mehndi design" fill sizes="(max-width: 640px) 100vw, 84vw" />
          </div>
          <input aria-label="Reveal before and after" type="range" min="5" max="95" value={position} onChange={(event) => setPosition(Number(event.target.value))} />
          <div className="compare-line" style={{ left: `${position}%` }}><span><ArrowLeft /><ArrowRight /></span></div>
        </div>
      </div>
    </section>
  );
}
