import { SITE_CONFIG, SPECIALIST_CREDENTIALS } from "@/data/landing";
import { Reveal } from "./Reveal";
import { MonogramIcon, ShieldIcon, WaveDivider } from "./SvgDefs";

export function SpecialistSection() {
  return (
    <section className="ib-bg-cream ib-section ib-specialist-band">
      <div className="ib-container ib-specialist-grid">
        <Reveal className="ib-specialist-frame"><MonogramIcon size={72} /><p className="ib-portrait-caption">{SITE_CONFIG.specialistName}</p><p className="ib-portrait-sub">{SITE_CONFIG.specialistRole}</p><p className="ib-portrait-note">Espaço reservado para foto editorial</p></Reveal>
        <Reveal><span className="ib-eyebrow">Quem conduz esta jornada</span><div className="ib-signature" style={{ marginBottom: "1.25rem" }}><MonogramIcon size={42} /><div className="ib-vline-gold" /><div className="ib-signature-text"><span className="ib-signature-name ib-signature-name--specialist">{SITE_CONFIG.specialistName}</span><span className="ib-signature-role">{SITE_CONFIG.specialistRole}</span></div></div><p className="ib-measure ib-specialist-bio">À frente da <strong>{SITE_CONFIG.brandName}</strong>, Marcos Monteiro orienta mães, pais e cuidadores com seriedade, acolhimento e firmeza para que a proteção aconteça antes do medo.</p><div className="ib-specialist-credentials">{SPECIALIST_CREDENTIALS.map((cred) => <div key={cred.text} className="ib-cred-item"><ShieldIcon size={18} /><span>{cred.text}</span></div>)}</div></Reveal>
      </div>
      <WaveDivider variant="specialist-to-deliverables" />
    </section>
  );
}
