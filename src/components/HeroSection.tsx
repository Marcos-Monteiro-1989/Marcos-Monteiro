import { SITE_CONFIG } from "@/data/landing";
import { ArrowRightIcon, MonogramIcon, ShieldIcon, TaperDivider, WaveDivider } from "./SvgDefs";

export function HeroSection() {
  return (
    <section className="ib-bg-cream ib-hero">
      <div className="ib-container ib-hero-grid">
        <div>
          <div className="ib-brand-lockup ib-hero-anim ib-d1">
            <MonogramIcon size={72} />
            <div className="ib-brand-title-wrap">
              <span className="ib-brand-word-top">Infância</span>
              <span className="ib-badge-skew"><span>Blindada</span></span>
            </div>
          </div>
          <div className="ib-hero-anim ib-d2">
            <p className="ib-hero-tagline">Educação sexual, diálogo e proteção na infância.</p>
            <TaperDivider />
          </div>
          <div className="ib-hero-anim ib-d3">
            <h1 className="ib-hero-headline">Proteja seus filhos de ataques sexuais e blinde a infância com diálogo seguro, acolhedor e sem tabus.</h1>
            <p className="ib-hero-copy">Um guia prático e direto para pais, mães e cuidadores enfrentarem os próprios bloqueios e saberem exatamente o que falar antes que o mundo fale primeiro.</p>
          </div>
          <div className="ib-hero-anim ib-d4">
            <div className="ib-hero-actions">
              <a href="#oferta" className="ib-cta-gold"><span>Quero blindar a infância do meu filho</span><ArrowRightIcon /></a>
              <div className="ib-hero-micro"><span><ShieldIcon size={14} /> Acesso imediato</span><span>Suporte em grupo</span><span>Atualizações inclusas</span></div>
            </div>
            <div className="ib-signature"><MonogramIcon size={38} /><div className="ib-vline-gold" /><div className="ib-signature-text"><span className="ib-signature-name">{SITE_CONFIG.specialistName}</span><span className="ib-signature-role">{SITE_CONFIG.specialistRole}</span></div></div>
          </div>
        </div>
        <div className="ib-hero-visual ib-hero-anim ib-d3">
          <div className="ib-portrait-stage">
            <div className="ib-portrait-badge"><MonogramIcon size={36} /></div>
            <p className="ib-portrait-caption">{SITE_CONFIG.specialistName}</p>
            <p className="ib-portrait-sub">{SITE_CONFIG.specialistRole}</p>
            <p className="ib-portrait-note">Espaço reservado para foto recortada em PNG</p>
          </div>
        </div>
      </div>
      <WaveDivider variant="hero" />
    </section>
  );
}
