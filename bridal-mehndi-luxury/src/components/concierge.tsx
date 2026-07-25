"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const questions = [
  { key: "occasion", label: "Kis occasion ke liye mehndi chahiye?", options: ["Meri shaadi", "Engagement", "Family function", "Festival"] },
  { key: "mood", label: "Aapko kaunsa look pasand hai?", options: ["Royal traditional", "Floral Arabic", "Modern minimal", "Indo-Arabic"] },
  { key: "detail", label: "Design kitna detailed ho?", options: ["Simple & light", "Medium detail", "Proper bridal", "Extra royal"] },
] as const;

const recommendations = [
  { name: "Royal Bridal Rachna", note: "Royal Bridal · Full coverage", image: "/images/gallery-bridal-1.png" },
  { name: "Floral Arabic Bel", note: "Arabic · Elegant & airy", image: "/images/gallery-arabic-1.png" },
  { name: "Modern Mandala", note: "Contemporary · Clean detail", image: "/images/gallery-mandala-1.png" },
];

export function StyleConcierge() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const complete = step === questions.length;
  const result = recommendations[answers.join("").length % recommendations.length];
  const choose = (option: string) => { setAnswers([...answers.slice(0, step), option]); setStep(step + 1); };
  const reset = () => { setStep(0); setAnswers([]); };
  return (
    <section className="concierge" id="concierge">
      <div className="concierge-intro">
        <span className="eyebrow"><i />Mehndi style finder</span>
        <h2>Aapke liye kaunsa<br /><em>design perfect hai?</em></h2>
        <p>Bas 3 easy questions ka answer dein aur apne occasion ke liye matching mehndi style dekhein.</p>
        <span className="concierge-note"><Sparkles /> Anjali style recommendation</span>
      </div>
      <div className="concierge-panel">
        <AnimatePresence mode="wait">
          {!complete ? (
            <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="question">
              <div className="question-progress"><span>0{step + 1} / 03</span><div><i style={{ width: `${((step + 1) / 3) * 100}%` }} /></div></div>
              <h3>{questions[step].label}</h3>
              <div className="answer-grid">
                {questions[step].options.map((option) => <button key={option} onClick={() => choose(option)}><span>{option}</span><ArrowRight /></button>)}
              </div>
              {step > 0 && <button className="back-button" onClick={() => setStep(step - 1)}><ArrowLeft /> Back</button>}
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="recommendation">
              <div className="recommendation-image"><Image src={result.image} alt={result.name} fill sizes="(max-width: 900px) 100vw, 45vw" /></div>
              <div className="recommendation-copy">
                <small>Aapka suggested design</small><h3>{result.name}</h3><span>{result.note}</span>
                <p>{answers[1]} style aur {answers[2].toLowerCase()} finish—aapke occasion ke liye yeh look beautifully suit karega.</p>
                <a href="#book">Anjali se baat karein <ArrowRight /></a>
                <button onClick={reset}><RotateCcw /> Phir se choose karein</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
