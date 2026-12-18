"use client";

import { useState } from "react";
import { FILTER_TABS, MODULES, type ModuleFilter } from "@/data/landing";
import { Reveal } from "./Reveal";
import { WaveDivider } from "./SvgDefs";

export function ModulesSection() {
  const [activeFilter, setActiveFilter] = useState<ModuleFilter>("all");
  return (
    <section id="modulos" className="ib-bg-teal-dark ib-section">
      <div className="ib-container">
        <Reveal className="ib-modules-head"><span className="ib-eyebrow">Guia Prático de Proteção</span><h2 className="ib-section-title">7 módulos práticos para construir um escudo de diálogo</h2><p className="ib-section-subtitle">Para pais, mães e cuidadores. Linguagem respeitosa, prática e direta ao ponto.</p></Reveal>
        <Reveal className="ib-filter-bar"><div role="tablist" aria-label="Filtrar módulos" style={{ display: "contents" }}>{FILTER_TABS.map((tab) => <button key={tab.value} type="button" role="tab" aria-selected={activeFilter === tab.value} className={`ib-filter-btn${activeFilter === tab.value ? " is-active" : ""}`} onClick={() => setActiveFilter(tab.value)}>{tab.label}</button>)}</div></Reveal>
        <div className="ib-modules-grid" id="ib-modules-grid">{MODULES.map((mod) => { const visible = activeFilter === "all" || mod.group === activeFilter; return <Reveal key={mod.number} as="article" forceVisible={activeFilter !== "all" && visible} className={`ib-card-glass ib-module-card${mod.featured ? " ib-module-card--featured" : ""}${visible ? "" : " is-dimmed"}`}><div className="ib-module-top"><span className="ib-module-num">{mod.number}</span><span className="ib-module-tag">{mod.tag}</span></div><h3 className="ib-module-title">{mod.title}</h3><p className="ib-module-obj"><strong>Objetivo:</strong> {mod.objective}</p><ul className="ib-module-list">{mod.items.map((item) => <li key={item}>{item}</li>)}</ul></Reveal>; })}</div>
      </div>
      <WaveDivider variant="modules-to-timeline" />
    </section>
  );
}
