import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  
  title: "Infância Blindada — Marcos Monteiro | Educação em Sexualidade",
  description: "Proteja seus filhos de ataques sexuais e blinde a infância com diálogo seguro, acolhedor e sem tabus.",
  openGraph: {
    title: "Infância Blindada — Marcos Monteiro",
    description: "Educação sexual, diálogo seguro e proteção na infância.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
