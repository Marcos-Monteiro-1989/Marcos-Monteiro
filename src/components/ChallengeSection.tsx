import { EDUCATOR_BLOCKS } from "@/data/landing";
import { Reveal } from "./Reveal";
import { WaveDivider } from "./SvgDefs";

export function ChallengeSection() {
  return (
    <section id="desafio" className="ib-bg-cream ib-section">
      <div className="ib-container">
        <Reveal><span className="ib-eyebrow">O silêncio não protege</span><h2 className="ib-section-title">A insegurança começa quando ninguém ensina como conversar</h2><p className="ib-pullquote">“A maioria dos pais não deixa de falar por falta de amor — deixa de falar porque ninguém ensinou como começar.”</p></Reveal>
        <div className="ib-blocks-grid">
          <Reveal as="article" className="ib-card-cream"><h3 className="ib-card-title">Os bloqueios de quem educa</h3><ul className="ib-clean-list">{EDUCATOR_BLOCKS.map((item) => <li key={item}>{item}</li>)}</ul></Reveal>
          <Reveal as="article" className="ib-card-cream"><h3 className="ib-card-title">A falta de preparo prático</h3><ul className="ib-clean-list"><li>Não saber <strong>como</strong> iniciar a conversa.</li><li>Não saber <strong>o que</strong> falar em cada fase do crescimento.</li><li>Travar nas perguntas difíceis ou falar mais do que o necessário.</li></ul></Reveal>
        </div>
        <Reveal className="ib-empathy-close"><p>Você não precisa carregar essa insegurança sozinho. Proteger começa com acolhimento, clareza e método.</p><a href="#modulos" className="ib-cta-gold ib-cta-gold--compact">Conhecer os 7 módulos</a></Reveal>
      </div>
      <WaveDivider variant="challenge-to-modules" />
    </section>
  );
}
