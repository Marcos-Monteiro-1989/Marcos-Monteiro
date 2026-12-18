import { DELIVERABLES } from "@/data/landing";
import { Reveal } from "./Reveal";
import { ShieldIcon, WaveDivider } from "./SvgDefs";

export function DeliverablesSection() {
  return (
    <section id="entregaveis" className="ib-bg-teal-dark ib-section">
      <div className="ib-container">
        <Reveal className="ib-deliverables-head"><span className="ib-eyebrow">Acompanhamento completo</span><h2 className="ib-section-title">Você não vai caminhar sozinho nessa proteção</h2><p className="ib-section-subtitle">Além do conteúdo prático, você entra em uma comunidade séria de famílias com suporte contínuo.</p></Reveal>
        <div className="ib-deliverables-grid">{DELIVERABLES.map((item) => <Reveal key={item.title} as="article" className={`ib-card-glass ${item.featured ? "ib-deliv-featured" : "ib-deliv-regular"}`}><div className="ib-deliv-icon"><ShieldIcon size={22} /></div><h3 className="ib-deliv-title">{item.title}</h3><p className="ib-deliv-text">{item.text}</p></Reveal>)}</div>
      </div>
      <WaveDivider variant="deliverables-to-testimonials" />
    </section>
  );
}
