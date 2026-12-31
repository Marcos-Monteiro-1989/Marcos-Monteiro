"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/landing";
import { MonogramIcon } from "./SvgDefs";

type HeaderProps = {
  variant?: "course" | "free-class";
};

export function Header({ variant = "course" }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`ib-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="ib-container ib-nav">
        <a href="#topo" className="ib-nav-brand" aria-label={`${SITE_CONFIG.brandName} — início`}>
          <MonogramIcon size={38} />
          <span>{SITE_CONFIG.brandName}</span>
        </a>
        {variant === "course" ? (
          <>
            <nav className="ib-nav-links" aria-label="Navegação principal">
              {NAV_LINKS.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            </nav>
            <a href="#oferta" className="ib-cta-gold ib-cta-gold--compact">Quero Proteger</a>
          </>
        ) : (
          <span className="ib-aula-header-label">Aula gratuita</span>
        )}
      </div>
    </header>
  );
}
