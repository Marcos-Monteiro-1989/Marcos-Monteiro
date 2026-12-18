import { TESTIMONIALS } from "@/data/landing";
import { Reveal } from "./Reveal";

export function TestimonialsSection() {
  return (
    <section className="ib-bg-cream ib-section">
      <div className="ib-container">
        <Reveal className="ib-centered-head"><span className="ib-eyebrow">Histórias e confiança</span><h2 className="ib-section-title">Famílias que escolheram o diálogo antes do medo</h2></Reveal>
        <div className="ib-quotes-grid">{TESTIMONIALS.map((item) => <Reveal key={item.quote} as="article" className="ib-card-cream"><div className="ib-quote-mark" aria-hidden="true">“</div><p className="ib-quote-text">{item.quote}</p><div className="ib-quote-meta">{item.meta}</div></Reveal>)}</div>
      </div>
    </section>
  );
}
