import { Bike } from "lucide-react";
import Image from "next/image";
import { Botao, BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { combosDividir } from "@/data/cardapio";

const [, amigos] = combosDividir;

/** Uma cena só: a mesa do Combo Amigos. Os outros combos moram em /combos. */
export function CombosHome() {
  return (
    <section data-ed="pedir" className="relative overflow-clip bg-[#0c0808] text-white">
      <div className="relative pb-16 lg:min-h-svh lg:pb-0">
        <div className="relative aspect-[4/5] w-full origin-[60%_60%] lg:absolute lg:inset-0 lg:aspect-auto">
          <Image src="/images/campanha/amigos-p.webp" alt={`${amigos.nome}: ${amigos.descricao}`} fill sizes="100vw" quality={85} className="object-cover object-[50%_28%] lg:hidden" />
          <Image src="/images/campanha/amigos-l.webp" alt={`${amigos.nome}: ${amigos.descricao}`} fill sizes="100vw" quality={85} className="object-cover object-[80%_60%] max-lg:hidden" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#0c0808] to-transparent" />
        </div>
        <div className="margem relative z-10 -mt-14 lg:mt-0 lg:flex lg:min-h-svh lg:w-[56%] lg:flex-col lg:justify-center">
          <TituloPrensado texto="Fome dividida, conta também." className="text-[11.4vw] leading-[0.98]! lg:text-[6.1vw]" />
          <Surgir className="mt-6 lg:mt-9">
            <h3 className="text-xl font-bold lg:text-2xl">{amigos.nome}</h3>
            <p className="mt-1 max-w-md text-lg leading-snug text-white/85">{amigos.chamada}</p>
            <div className="mt-5 flex flex-wrap items-end gap-x-7 gap-y-4">
              <Preco valor={amigos.preco} aPartirDe className="gap-1.5 text-[3rem] lg:text-[4.2rem]" />
              <BotaoPedir item={amigos.id} tamanho="g" sobre={amigos.nome}>PEDIR {amigos.nome.toUpperCase()}</BotaoPedir>
            </div>
            <Botao href="/combos" tom="vazado" className="mt-4">VER TODOS OS COMBOS</Botao>
            <p className="mt-5 flex items-center gap-2 font-semibold text-cheddar"><Bike className="size-5" aria-hidden /> Combo Amigos sai só no delivery.</p>
          </Surgir>
        </div>
      </div>

    </section>
  );
}
