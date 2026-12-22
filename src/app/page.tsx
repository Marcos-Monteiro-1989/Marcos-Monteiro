import { MonogramIcon } from "@/components/SvgDefs";
import { SITE_CONFIG } from "@/data/landing";

export default function HomePage() {
  return (
    <main className="ib-bg-cream ib-section" id="topo">
      <div className="ib-container" style={{ maxWidth: "720px", textAlign: "center" }}>
        <MonogramIcon size={72} />
        <h1 className="ib-section-title" style={{ marginTop: "1.25rem" }}>
          {SITE_CONFIG.specialistName}
        </h1>
        <p className="ib-section-subtitle">
          Marcos Monteiro é profissional de educação em sexualidade e orienta
          famílias com acolhimento, clareza e respeito para fortalecer o diálogo
          e proteger crianças e adolescentes.
        </p>
      </div>
    </main>
  );
}
