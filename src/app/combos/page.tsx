import { Bike } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ChefEd } from "@/components/mascote/ChefEd";
import { VitrineCombos } from "@/components/combos/VitrineCombos";
import { BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { combosDividir, combosSmash } from "@/data/cardapio";

export const metadata: Metadata = {
  title: "Combos",
  description: "Combos da Ed Burger em Natal/RN: smash, burger de 150g e combos para dividir com batata e bebida, a partir de R$ 44.",
  alternates: { canonical: "/combos" },
};

export default function PaginaCombos() {
  return (
    <>
      <section className="grao relative overflow-clip bg-tinta text-white">
        <div className="margem grid items-end gap-6 pt-28 lg:grid-cols-[1.3fr_1fr] lg:pt-36">
          <div className="lg:pb-20">
            <TituloPrensado as="h1" texto="Burger, batata e bebida." className="text-[clamp(2.9rem,13.5vw,5.5rem)] lg:text-[clamp(5rem,8.8vw,10.5rem)]" />
            <p className="mt-6 max-w-md text-lg text-white/85 lg:text-2xl">Doze combos: quatro de smash, seis de 150g e dois para dividir.</p>
          </div>
          <Surgir de="esquerda" className="ml-auto w-60 sm:w-80 lg:w-full lg:max-w-md">
            <div className="relative">
              <div className="absolute inset-x-0 bottom-0 top-[20%] rounded-t-full bg-coral" />
              <ChefEd pose="joia" humor="feliz" titulo="Chef Ed fazendo joinha" className="relative block w-full" />
            </div>
          </Surgir>
        </div>
      </section>

      <section aria-labelledby="dividir" className="margem overflow-clip bg-coral py-16 lg:py-28">
        <div id="dividir"><TituloPrensado texto="Para dividir" className="text-[clamp(2.5rem,11vw,4rem)] lg:text-[clamp(4rem,6.4vw,7rem)]" /></div>
        <p className="mt-4 flex items-center gap-2 text-lg font-semibold lg:text-xl"><Bike className="size-6" aria-hidden /> Combos exclusivos para delivery.</p>
        <div className="mt-12 grid gap-16 lg:mt-20 lg:grid-cols-2 lg:gap-12">
          {combosDividir.map((c, i) => (
            <Surgir key={c.id} de={i ? "direita" : "esquerda"} className={i ? "lg:mt-28" : ""}>
              <article className="group">
                <Image src={`/images/destaques/${c.id}.webp`} alt={`${c.nome}: ${c.descricao}`} width={1100} height={660} sizes="(min-width: 1024px) 46vw, 92vw" quality={85} className="sombra-chapa h-auto w-full transition-transform duration-700 ease-prensa group-hover:scale-[1.04]" />
                <div className="mt-7 border-t-[5px] border-tinta pt-5">
                  <div className="flex items-start justify-between gap-5">
                    <h3 className="titulo text-[clamp(1.9rem,4vw,3.6rem)]">{c.nome}</h3>
                    <Preco valor={c.preco} aPartirDe className="shrink-0 gap-1.5 text-[clamp(1.8rem,3.6vw,3.2rem)]" />
                  </div>
                  <p className="mt-2 text-lg font-bold">{c.chamada}</p>
                  <p className="mt-1 max-w-lg">{c.descricao}</p>
                  <BotaoPedir tom="tinta" tamanho="g" className="mt-6" sobre={c.nome}>PEDIR {c.nome.toUpperCase()}</BotaoPedir>
                </div>
              </article>
            </Surgir>
          ))}
        </div>
      </section>

      <section aria-labelledby="combo-smash" className="margem grao relative overflow-clip bg-tinta py-20 text-white lg:py-32">
        <div className="relative z-10">
          <div id="combo-smash"><TituloPrensado texto="Combos Smash 75g" className="max-w-[8em] text-[clamp(2.5rem,11vw,4rem)] lg:max-w-none lg:text-[clamp(4rem,6.4vw,7rem)]" /></div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 lg:mt-16 lg:grid-cols-4 lg:gap-x-6">
            {combosSmash.map((c, i) => (
              <Surgir key={c.id} atraso={i * 0.07} className={`flex ${i % 2 ? "lg:mt-16" : ""}`}>
                <article className="group flex w-full flex-col">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-[4rem] rounded-b-lg bg-gelo lg:rounded-t-[7rem]">
                    <Image src={c.imagem} alt={`${c.nome}: ${c.descricao}`} fill sizes="(min-width: 1024px) 23vw, 45vw" quality={85} className="object-cover object-[48%_60%] transition-transform duration-1000 ease-prensa group-hover:scale-[1.07]" />
                  </div>
                  <h3 className="titulo mt-4 text-[clamp(1.05rem,4.7vw,1.7rem)] lg:text-[clamp(1.4rem,1.9vw,2.1rem)]">{c.nome}</h3>
                  <p className="mb-4 mt-2 leading-snug text-white/80">{c.descricao}</p>
                  <Preco valor={c.preco} aPartirDe className="mt-auto gap-1.5 text-[1.6rem] text-cheddar lg:text-[2.1rem]" />
                  <BotaoPedir className="mt-4 self-start" sobre={c.nome}>PEDIR</BotaoPedir>
                </article>
              </Surgir>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="combo-burger" data-ed="pedir" className="margem bg-gelo py-20 lg:py-32">
        <div id="combo-burger"><TituloPrensado texto="Combos Burger 150g" className="mb-12 max-w-[8em] text-[clamp(2.5rem,11vw,4rem)] lg:mb-16 lg:max-w-none lg:text-[clamp(4rem,6.4vw,7rem)]" /></div>
        <VitrineCombos />
      </section>
    </>
  );
}
