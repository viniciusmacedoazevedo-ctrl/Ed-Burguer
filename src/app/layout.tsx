import type { Metadata, Viewport } from "next";
import { Dela_Gothic_One, Familjen_Grotesk } from "next/font/google";
import { Cabecalho } from "@/components/layout/Cabecalho";
import { Rodape } from "@/components/layout/Rodape";
import { EdConversa } from "@/components/mascote/EdConversa";
import { ProvedorMovimento } from "@/components/ui/ProvedorMovimento";
import { site, urlDoSite } from "@/data/site";
import { dadosEstruturados } from "@/lib/seo";
import "./globals.css";

const titulo = Dela_Gothic_One({ weight: "400", subsets: ["latin"], variable: "--fonte-titulo", display: "swap" });
const texto = Familjen_Grotesk({ subsets: ["latin"], variable: "--fonte-texto", display: "swap" });

const descricao =
  "Hamburgueria artesanal no Tirol, em Natal/RN. Smash de 75g, burgers de 150g, combos e o ED Sertanejo com carne de sol e queijo coalho. Veja o cardápio e peça online.";

export const metadata: Metadata = {
  metadataBase: new URL(urlDoSite),
  title: { default: "Ed Burger | Hamburgueria artesanal em Natal/RN", template: "%s | Ed Burger, Natal/RN" },
  description: descricao,
  applicationName: site.nome,
  keywords: ["hamburgueria em Natal", "hamburgueria artesanal Natal RN", "hambúrguer Tirol", "smash burger Natal", "delivery de hambúrguer Natal", "Ed Burger"],
  openGraph: { type: "website", locale: "pt_BR", siteName: site.nome, title: "Ed Burger | Hamburgueria artesanal em Natal/RN", description: descricao },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#161616", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados()) }} />
        <a href="#conteudo" className="pao fixed left-4 top-0 z-[90] -translate-y-[130%] bg-cheddar px-5 py-3 font-bold focus:translate-y-3">
          Pular para o conteúdo
        </a>
        <ProvedorMovimento>
          <Cabecalho />
          <main id="conteudo">{children}</main>
          <Rodape />
          <EdConversa />
        </ProvedorMovimento>
      </body>
    </html>
  );
}
