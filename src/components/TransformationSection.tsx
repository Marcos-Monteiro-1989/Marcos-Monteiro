import { TIMELINE_STEPS } from "@/data/landing";
import { Reveal } from "./Reveal";
import { TaperDivider } from "./SvgDefs";

export function TransformationSection() {
  return (
    <section className="ib-bg-cream ib-section">
      <div className="ib-container ib-timeline-layout">
        <div className="ib-timeline-sticky"><span className="ib-eyebrow">Soluções práticas</span><h2 className="ib-section-title">O que muda dentro da sua casa</h2><TaperDivider /><p className="ib-section-subtitle">Cada conversa segura construída hoje se torna uma camada real de proteção para o futuro do seu filho.</p></div>
        <div className="ib-timeline">{TIMELINE_STEPS.map((item) => <Reveal key={item.step} className="ib-timeline-item"><div className="ib-timeline-step">{item.step}</div><p>{item.description}</p></Reveal>)}</div>
      </div>
    </section>
  );
}
