import { FOOTER_LINKS, SITE_CONFIG } from "@/data/landing";
import { MonogramIcon } from "./SvgDefs";

type FooterProps = {
  variant?: "course" | "free-class";
};

export function Footer({ variant = "course" }: FooterProps) {
  return (
    <footer className="ib-footer ib-bg-teal-dark">
      <div className="ib-container ib-footer-inner">
        <div className="ib-signature">
          <MonogramIcon size={42} />
          <div className="ib-vline-gold" />
          <div className="ib-signature-text">
            <span className="ib-signature-name ib-signature-name--footer">{SITE_CONFIG.specialistName}</span>
            <span className="ib-signature-role ib-signature-role--footer">{SITE_CONFIG.brandName}</span>
          </div>
        </div>
        <p>{SITE_CONFIG.copyright}</p>
        {variant === "course" && (
          <nav className="ib-footer-links" aria-label="Links legais e navegação">
            {FOOTER_LINKS.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
          </nav>
        )}
      </div>
    </footer>
  );
}
