"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { Bike } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { ChefEd } from "@/components/mascote/ChefEd";
import { Botao, BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { combosDividir, combosSmash } from "@/data/cardapio";
import { useReduzido } from "@/lib/useReduzido";

const [casal, amigos] = combosDividir;

export function CombosHome() {
  const ref = useRef<HTMLDivElement>(null);
  const reduzido = useReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.6], reduzido ? [1, 1] : [1.16, 1]);
  return (
    <section data-ed="combos" className="relative overflow-clip bg-[#0c0808] text-white">
      {/* Combo Amigos: a mesa inteira */}
      <div ref={ref} className="relative lg:min-h-svh">
        <motion.div style={{ scale }} className="relative aspect-[4/5] w-full origin-[60%_60%] lg:absolute lg:inset-0 lg:aspect-auto">
          <Image src="/images/campanha/amigos-p.webp" alt={`${amigos.nome}: ${amigos.descricao}`} fill sizes="100vw" quality={85} className="object-cover object-[50%_28%] lg:hidden" />
          <Image src="/images/campanha/amigos-l.webp" alt={`${amigos.nome}: ${amigos.descricao}`} fill sizes="100vw" quality={85} className="object-cover object-[80%_60%] max-lg:hidden" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#0c0808] to-transparent" />
        </motion.div>
        <div className="margem relative z-10 -mt-14 lg:mt-0 lg:flex lg:min-h-svh lg:w-[56%] lg:flex-col lg:justify-center">
          <TituloPrensado texto="Fome dividida, conta também." className="text-[11.4vw] leading-[0.98]! lg:text-[6.1vw]" />
          <Surgir className="mt-6 lg:mt-9">
            <h3 className="text-xl font-bold lg:text-2xl">{amigos.nome}</h3>
            <p className="mt-1 max-w-md text-lg leading-snug text-white/85">{amigos.chamada}</p>
            <div className="mt-5 flex flex-wrap items-end gap-x-7 gap-y-4">
              <Preco valor={amigos.preco} aPartirDe className="gap-1.5 text-[3rem] lg:text-[4.2rem]" />
              <BotaoPedir tamanho="g" sobre={amigos.nome}>PEDIR {amigos.nome.toUpperCase()}</BotaoPedir>
            </div>
            <p className="mt-5 flex items-center gap-2 font-semibold text-cheddar"><Bike className="size-5" aria-hidden /> Casal e Amigos saem só no delivery.</p>
          </Surgir>
        </div>
      </div>

      {/* Combo Casal e o convite do Ed */}
      <div className="relative mt-20 grid lg:mt-0 lg:grid-cols-2">
        <div className="group relative min-h-[136vw] overflow-clip bg-[#f55f38] text-tinta sm:min-h-[104vw] lg:min-h-[46rem]">
          <Image src={casal.imagem} alt={`${casal.nome}: ${casal.descricao}`} fill sizes="(min-width: 1024px) 50vw, 100vw" quality={85} className="object-cover max-lg:h-[108vw]! max-lg:object-[50%_60%] max-lg:[mask-image:linear-gradient(#000_80%,transparent)] lg:object-[50%_40%] transition-transform duration-[1.2s] ease-prensa group-hover:scale-[1.04]" />
          <div className="margem absolute inset-x-0 top-0 pt-9 lg:pt-12">
            <h3 className="titulo text-[11vw] leading-[0.95]! lg:text-[4.6vw]">{casal.nome}</h3>
          </div>
          <div className="margem absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 pb-8 lg:pb-11">
            <Preco valor={casal.preco} aPartirDe className="gap-1.5 text-[2.8rem] lg:text-[3.8rem]" />
            <BotaoPedir tom="tinta" tamanho="g" sobre={casal.nome}>PEDIR {casal.nome.toUpperCase()}</BotaoPedir>
          </div>
        </div>
        <div className="embalagem relative flex min-h-[34rem] flex-col overflow-clip bg-tinta">
          <div aria-hidden className="absolute inset-0 bg-tinta/88" />
          <div className="margem relative pt-12 lg:pt-14">
            <p className="titulo text-[8.2vw] leading-[1.05]! lg:text-[3.3vw]">Só pra você? Burger, batata e bebida a partir de R$ {combosSmash[0].preco},00.</p>
            <Botao href="/combos" tom="claro" tamanho="g" className="mt-6">VER TODOS OS COMBOS</Botao>
          </div>
          <Surgir de="baixo" className="relative ml-auto mr-[8%] mt-auto w-[62%] max-w-sm pt-10 lg:w-[54%]">
            <ChefEd pose="aponta-esq" humor="feliz" titulo="Chef Ed apontando para os combos" className="block w-full" />
          </Surgir>
        </div>
      </div>
    </section>
  );
}
