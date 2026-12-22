import Link from "next/link";
import { ChefEd } from "@/components/mascote/ChefEd";
import { MascoteViva } from "@/components/mascote/Rosto";
import { BotaoPedir } from "@/components/ui/Botao";
import { IconeInstagram } from "@/components/ui/IconeInstagram";
import { IconeWhatsApp } from "@/components/ui/IconeWhatsApp";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { horario, navegacao, site } from "@/data/site";

export function Rodape() {
  return (
    <footer className="relative overflow-clip bg-coral text-tinta">
      <div className="margem grid items-end gap-x-10 pt-16 lg:grid-cols-[1.35fr_1fr] lg:pt-28">
        <div className="pb-8 lg:pb-24">
          <TituloPrensado texto="Bora pedir?" className="text-[15vw] leading-[0.92]! lg:text-[9.4vw]" />
          <BotaoPedir tom="tinta" tamanho="g" className="mt-7 max-sm:w-full lg:min-h-18 lg:px-11 lg:text-xl" />
        </div>
        <Surgir de="baixo" className="ml-auto mr-[6%] w-[58%] max-w-sm lg:w-[86%] lg:max-w-md">
          <ChefEd pose="joia" titulo="Chef Ed fazendo joinha" className="block w-full" />
        </Surgir>
      </div>

      <div className="relative bg-tinta text-white">
        <div className="margem grid gap-10 pb-6 pt-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.3fr_1.2fr] lg:pt-20">
          <nav aria-label="Rodapé">
            <ul className="columns-2 gap-6 text-lg font-semibold">
              {navegacao.map((i) => (
                <li key={i.href}><Link href={i.href} className="inline-block py-1.5 transition-colors hover:text-coral">{i.rotulo}</Link></li>
              ))}
            </ul>
          </nav>

          <address className="not-italic text-white/80">
            <p className="text-lg font-bold text-white">{site.endereco.rua}</p>
            <p>{site.endereco.bairro}, {site.endereco.cidade}/{site.endereco.uf}</p>
            {horario && <p className="mt-2">{horario.texto}</p>}
            <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 transition-colors hover:text-white">
              <IconeWhatsApp className="size-4.5" /> {site.whatsapp.numero}
              <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
            </a>
          </address>

          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 self-start">
            <span className="pao grid size-18 shrink-0 place-items-center bg-white transition-transform duration-400 ease-prensa group-hover:-rotate-8"><IconeInstagram cores className="size-11" /></span>
            <span className="text-2xl font-bold leading-tight">{site.instagram.usuario}<span className="sr-only"> no Instagram (abre em nova aba)</span></span>
          </a>
        </div>

        {/* A marca fecha o site do tamanho que abriu. */}
        <Link href="/" aria-label="Ed Burger, página inicial" className="flex items-end justify-center gap-[1.4vw] px-[3vw] pb-24 pt-8 lg:pb-10">
          <MascoteViva className="h-auto w-[15.5vw] shrink-0" />
          <span aria-hidden className="titulo whitespace-nowrap text-[10.3vw] leading-[0.95]! tracking-[-0.03em]!">ED BURGER</span>
        </Link>
      </div>
    </footer>
  );
}
