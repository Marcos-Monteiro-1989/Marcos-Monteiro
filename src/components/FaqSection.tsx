"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/data/landing";
import { Reveal } from "./Reveal";
import { WaveDivider } from "./SvgDefs";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section id="duvidas" className="ib-bg-cream ib-section ib-section--faq">
      <div className="ib-container"><Reveal className="ib-centered-head ib-centered-head--faq"><span className="ib-eyebrow">Perguntas frequentes</span><h2 className="ib-section-title">Respostas diretas para suas dúvidas</h2></Reveal><Reveal className="ib-faq-list">{FAQ_ITEMS.map((item, index) => { const open = openIndex === index; const triggerId = `faq-trigger-${index}`; const panelId = `faq-panel-${index}`; return <div key={item.question} className="ib-faq-item"><button id={triggerId} type="button" className="ib-faq-trigger" aria-expanded={open} aria-controls={panelId} onClick={() => setOpenIndex(open ? null : index)}><span>{item.question}</span><span className="ib-faq-plus" aria-hidden="true">+</span></button><div id={panelId} role="region" aria-labelledby={triggerId} className={`ib-faq-panel${open ? " is-open" : ""}`}><div className="ib-faq-panel-inner"><p>{item.answer}</p></div></div></div>; })}</Reveal></div>
      <WaveDivider variant="faq-to-footer" />
    </section>
  );
}
