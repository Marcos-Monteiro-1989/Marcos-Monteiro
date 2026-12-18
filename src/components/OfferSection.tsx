"use client";

import { useState } from "react";
import { OFFER_ITEMS, PRICING, SITE_CONFIG } from "@/data/landing";
import { CheckoutModal } from "./CheckoutModal";
import { Reveal } from "./Reveal";
import { ArrowRightIcon, CheckIcon, ShieldIcon } from "./SvgDefs";

export function OfferSection() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <>
      <section id="oferta" className="ib-bg-cream ib-section">
        <div className="ib-container"><Reveal className="ib-offer-card"><div className="ib-offer-badge-wrap"><span className="ib-badge-skew ib-badge-skew--gold"><span>Acesso Completo</span></span></div><h2 className="ib-section-title ib-offer-title">{SITE_CONFIG.brandName}</h2><p className="ib-section-subtitle ib-offer-subtitle">Tudo o que você precisa para proteger seu filho com diálogo seguro e acolhimento.</p><ul className="ib-offer-list">{OFFER_ITEMS.map((item) => <li key={item}><span className="ib-offer-check"><CheckIcon /></span><span>{item}</span></li>)}</ul><div className="ib-price-box"><div className="ib-price-label">{PRICING.label}</div><div className="ib-price-main">{PRICING.installments}</div><div className="ib-price-cash">{PRICING.cash}</div><div className="ib-price-note">{PRICING.note}</div></div>{SITE_CONFIG.checkoutUrl ? <a href={SITE_CONFIG.checkoutUrl} target="_blank" rel="noopener noreferrer" className="ib-cta-gold ib-offer-cta"><span>Quero proteger meus filhos agora</span><ArrowRightIcon /></a> : <button type="button" className="ib-cta-gold ib-offer-cta" onClick={() => setModalOpen(true)}><span>Quero proteger meus filhos agora</span><ArrowRightIcon /></button>}<div className="ib-guarantee"><div className="ib-guarantee-title"><ShieldIcon size={18} />{PRICING.guaranteeTitle}</div><p>{PRICING.guaranteeCopy}</p></div></Reveal></div>
      </section>
      <CheckoutModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
