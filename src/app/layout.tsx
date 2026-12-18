import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Montserrat } from "next/font/google";
// @ts-expect-error Next.js handles global CSS imports.
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], style: ["normal", "italic"], variable: "--font-montserrat", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans", display: "swap" });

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
    <html lang="pt-BR" className={`${montserrat.variable} ${cormorant.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
