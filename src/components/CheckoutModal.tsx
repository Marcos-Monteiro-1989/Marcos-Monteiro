"use client";

import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "@/data/landing";
import { ShieldIcon } from "./SvgDefs";

export function CheckoutModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div className={`ib-modal-backdrop${isOpen ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-labelledby="ibModalTitle" aria-hidden={!isOpen} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="ib-modal"><div className="ib-modal-icon-wrap"><ShieldIcon size={54} /></div><h2 id="ibModalTitle" className="ib-modal-title">Link de checkout pronto para conexão</h2><p>Quando você conectar o link oficial da plataforma de pagamento no botão de oferta, o usuário será direcionado automaticamente para concluir a inscrição no {SITE_CONFIG.brandName}.</p><button ref={closeRef} type="button" className="ib-cta-gold" style={{ width: "100%" }} onClick={onClose}>Voltar para a página</button></div>
    </div>
  );
}
