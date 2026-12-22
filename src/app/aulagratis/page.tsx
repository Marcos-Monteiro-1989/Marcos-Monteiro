"use client";

import { FormEvent, useState } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function AulaGratisPage() {
  const [acessoLiberado, setAcessoLiberado] = useState(false);

  function liberarAula(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAcessoLiberado(true);
  }

  return (
    <>
      <Header />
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

                <button className="ib-cta-gold ib-aula-submit" type="submit">
                  Assistir aula gratuita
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
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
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
      <Footer />
    </>
  );
}
