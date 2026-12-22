"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { Bike } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { Botao, BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { combosDividir, combosSmash } from "@/data/cardapio";

const [casal, amigos] = combosDividir;

export function CombosHome() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  return (
    <section ref={ref} className="grao relative overflow-clip bg-tinta text-white">
      <motion.div aria-hidden style={{ x }} className="embalagem h-36 w-[125%] border-b-4 border-coral lg:h-48" />

      <div className="margem grid gap-x-12 pt-20 lg:grid-cols-[1.35fr_1fr] lg:pt-28">
        <TituloPrensado texto="Fome dividida, conta também." className="text-[clamp(2.5rem,10.8vw,4rem)] lg:text-[clamp(3.6rem,6.4vw,7.4rem)]" />
        <div className="mt-6 lg:mt-0 lg:self-end">
          <p className="max-w-md text-lg text-white/85 lg:text-xl">Smash PCQ para a dupla ou para o trio, com batata, bebida e molho da casa para todo mundo.</p>
          <p className="mt-3 flex items-center gap-2 font-semibold text-cheddar"><Bike className="size-5" aria-hidden /> Casal e Amigos saem só no delivery.</p>
        </div>
      </div>

      <div className="margem mt-14 grid gap-y-16 lg:mt-20 lg:grid-cols-12 lg:gap-x-8">
        {[casal, amigos].map((c, i) => (
          <Surgir key={c.id} de={i ? "direita" : "esquerda"} className={i ? "lg:col-span-7 lg:mt-24" : "lg:col-span-5"}>
            <article className="group">
              <div className={`pao-grande relative grid place-items-center overflow-hidden ${i ? "aspect-[5/4] bg-coral lg:aspect-[16/10]" : "aspect-[5/4] bg-gelo"}`}>
                <Image src={`/images/destaques/${c.id}.webp`} alt={`${c.nome}: ${c.descricao}`} width={1298} height={770} sizes="(min-width: 1024px) 55vw, 92vw" quality={85} className="sombra-chapa h-auto w-[86%] transition-transform duration-1000 ease-prensa group-hover:scale-105" />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="titulo text-[clamp(1.7rem,3vw,3rem)]">{c.nome}</h3>
                  <p className="mt-2 text-lg text-white/85">{c.chamada}</p>
                </div>
                <Preco valor={c.preco} aPartirDe className="shrink-0 gap-1.5 text-[clamp(1.6rem,3vw,2.8rem)]" />
              </div>
              <BotaoPedir className="mt-5" sobre={c.nome}>PEDIR {c.nome.toUpperCase()}</BotaoPedir>
            </article>
          </Surgir>
        ))}
      </div>

      <div className="margem relative mt-24 lg:mt-32">
        <div className="grid items-end lg:grid-cols-[auto_1fr] lg:gap-10">
          <Surgir de="esquerda" className="order-2 w-60 lg:order-1 lg:w-88">
            <Image src="/marca/chef-aponta.svg" alt="Chef Ed apontando para os combos" width={1190} height={1370} unoptimized className="h-auto w-full" />
          </Surgir>
          <div className="order-1 pb-10 lg:order-2 lg:pb-20">
            <p className="titulo max-w-[14em] text-[clamp(1.7rem,6.6vw,2.6rem)] leading-[1.12]! lg:text-[clamp(2.2rem,3.4vw,4rem)]">
              Só para você? Combo com burger, batata e bebida a partir de R$ {combosSmash[0].preco},00.
            </p>
            <div className="mt-7"><Botao href="/combos" tom="claro" tamanho="g">VER TODOS OS COMBOS</Botao></div>
          </div>
        </div>
      </div>
    </section>
  );
}
