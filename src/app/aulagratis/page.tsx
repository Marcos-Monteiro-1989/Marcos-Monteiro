"use client";

import { FormEvent, useState } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { supabase } from "@/lib/supabase";

export default function AulaGratisPage() {
  const [acessoLiberado, setAcessoLiberado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function liberarAula(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro(null);
    setEnviando(true);

    const formData = new FormData(event.currentTarget);
    const nome = String(formData.get("nome") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const apenasDigitos = String(formData.get("whatsapp") ?? "").replace(/\D/g, "");
    const whatsapp =
      apenasDigitos.length === 10 || apenasDigitos.length === 11
        ? `55${apenasDigitos}`
        : apenasDigitos;
    const params = new URLSearchParams(window.location.search);

    try {
      const { error } = await supabase.from("leads").insert({
        nome,
        whatsapp,
        email,
        origem: "aula-gratuita",
        utm_source: params.get("utm_source"),
        utm_medium: params.get("utm_medium"),
        utm_campaign: params.get("utm_campaign"),
        utm_content: params.get("utm_content"),
        utm_term: params.get("utm_term"),
      });

      if (error && error.code !== "23505") {
        setErro("Não foi possível liberar a aula agora. Confira seus dados e tente novamente.");
        return;
      }

      setAcessoLiberado(true);
    } catch {
      setErro("Não foi possível liberar a aula agora. Confira seus dados e tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <Header variant="free-class" />
      <main id="topo" className="ib-aula-page">
        <div className="ib-container ib-aula-container">
          {!acessoLiberado ? (
            <section className="ib-aula-card" aria-labelledby="titulo-aula">
              <div className="ib-aula-heading">
                <span className="ib-eyebrow">Aula gratuita</span>
                <h1 id="titulo-aula" className="ib-section-title">
                  Para acessar a aula, preencha o formulário
                </h1>
                <p className="ib-section-subtitle">
                  Informe seus dados abaixo e tenha acesso imediato ao conteúdo.
                </p>
              </div>

              <form className="ib-aula-form" onSubmit={liberarAula}>
                <label htmlFor="nome">Nome</label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  autoComplete="name"
                  placeholder="Seu nome"
                  required
                />

                <label htmlFor="whatsapp">WhatsApp</label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  placeholder="(00) 00000-0000"
                  required
                />

                <label htmlFor="email">E-mail</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="voce@email.com"
                  required
                />

                {erro && (
                  <p className="ib-aula-error" role="alert">
                    {erro}
                  </p>
                )}

                <button
                  className="ib-cta-gold ib-aula-submit"
                  type="submit"
                  disabled={enviando}
                  aria-busy={enviando}
                >
                  {enviando ? "Liberando aula..." : "Assistir aula gratuita"}
                </button>
              </form>
            </section>
          ) : (
            <section className="ib-aula-video-section" aria-labelledby="titulo-video">
              <div className="ib-aula-heading">
                <span className="ib-eyebrow">Sua aula está liberada</span>
                <h1 id="titulo-video" className="ib-section-title">
                  Assista à aula gratuita
                </h1>
                <p className="ib-section-subtitle">
                  Um conteúdo prático para começar a fortalecer o diálogo e a proteção na infância.
                </p>
              </div>

              <div className="ib-aula-video">
                <iframe
                  src="https://www.youtube.com/embed/A3U0FrEw8Pc"
                  title="Aula gratuita"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer variant="free-class" />
    </>
  );
}
