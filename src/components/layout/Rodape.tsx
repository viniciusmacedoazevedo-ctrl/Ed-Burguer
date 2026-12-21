import Image from "next/image";
import Link from "next/link";
import { BotaoPedir } from "@/components/ui/Botao";
import { IconeInstagram } from "@/components/ui/IconeInstagram";
import { IconeWhatsApp } from "@/components/ui/IconeWhatsApp";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { horario, navegacao, site } from "@/data/site";

export function Rodape() {
  return (
    <footer className="relative overflow-clip bg-tinta text-white">
      <div className="margem grid items-end gap-x-10 gap-y-12 pt-20 lg:grid-cols-[1.2fr_1fr] lg:pt-28">
        <div className="pb-4 lg:pb-20">
          <TituloPrensado texto="Deu fome?" className="text-[clamp(3rem,11.5vw,9.5rem)]" />
          <BotaoPedir tamanho="g" className="mt-8" />
        </div>
        <Surgir de="direita" className="relative ml-auto w-[min(78vw,27rem)]">
          <div className="pao-grande absolute inset-x-0 bottom-0 top-[22%] rounded-b-none! bg-coral" />
          <Image src="/marca/chef-aceno.svg" alt="Chef Ed, a mascote da Ed Burger com chapéu e avental, acenando" width={1010} height={1370} unoptimized className="relative mx-auto h-auto w-[82%]" />
        </Surgir>
      </div>

      <div className="border-t-4 border-coral">
        <div className="margem grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.3fr_1.2fr]">
          <Link href="/" className="flex items-center gap-3 self-start" aria-label="Ed Burger, página inicial">
            <Image src="/marca/mascote.svg" alt="" width={138} height={149} unoptimized className="h-20 w-auto" />
            <span className="titulo text-2xl leading-[0.9]">ED<br />BURGER</span>
          </Link>

          <nav aria-label="Rodapé">
            <ul className="columns-2 gap-6 font-semibold">
              {navegacao.map((i) => (
                <li key={i.href}><Link href={i.href} className="inline-block py-1.5 transition-colors hover:text-coral">{i.rotulo}</Link></li>
              ))}
            </ul>
          </nav>

          <address className="not-italic text-white/80">
            <p className="font-bold text-white">{site.endereco.rua}</p>
            <p>{site.endereco.bairro}, {site.endereco.cidade}/{site.endereco.uf}</p>
            {horario && <p className="mt-2">{horario.texto}</p>}
            <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 transition-colors hover:text-white">
              <IconeWhatsApp className="size-4.5" /> {site.whatsapp.numero}
              <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
            </a>
          </address>

          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 self-start">
            <span className="pao grid size-16 shrink-0 place-items-center bg-white transition-transform duration-400 ease-prensa group-hover:-rotate-8"><IconeInstagram cores className="size-9" /></span>
            <span className="text-2xl font-bold leading-tight">{site.instagram.usuario}<span className="sr-only"> no Instagram (abre em nova aba)</span></span>
          </a>
        </div>
      </div>

      <p className="margem pb-8 text-sm text-nevoa">Ed Burger, hamburgueria artesanal em Natal, Rio Grande do Norte.</p>
    </footer>
  );
}
