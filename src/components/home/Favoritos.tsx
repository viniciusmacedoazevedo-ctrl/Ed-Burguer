"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Botao } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { destaques, type Produto } from "@/data/cardapio";

const [salada, bacon, camarao] = destaques;

/**
 * Três painéis que se empilham ao rolar: o de baixo recua enquanto
 * o próximo passa por cima. Cada burger tem a sua composição.
 */
export function Favoritos() {
  return (
    <section aria-labelledby="favoritos" className="relative bg-tinta">
      <h2 id="favoritos" className="sr-only">Os favoritos da casa</h2>
      <Painel className="bg-gelo"><Salada p={salada} /></Painel>
      <Painel className="bg-coral" chef><Bacon p={bacon} /></Painel>
      <Painel className="bg-tinta text-white" ultimo><Camarao p={camarao} /></Painel>
    </section>
  );
}

function Painel({ children, className, chef, ultimo }: { children: React.ReactNode; className: string; chef?: boolean; ultimo?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzido = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, ultimo || reduzido ? 1 : 0.9]);
  const opacity = useTransform(scrollYProgress, [0.2, 1], [0, ultimo || reduzido ? 0 : 0.6]);
  return (
    <div ref={ref} data-chef={chef ? "favoritos" : undefined} className="[@media(min-height:640px)]:sticky [@media(min-height:640px)]:top-0">
      <motion.article style={{ scale }} className={`relative flex min-h-[max(38rem,100svh)] flex-col overflow-clip ${className}`}>
        {children}
        <motion.div aria-hidden style={{ opacity }} className="pointer-events-none absolute inset-0 z-30 bg-tinta" />
      </motion.article>
    </div>
  );
}

const conhecer = (p: Produto) => `/destaques?burger=${p.id}`;

/** Foto de estúdio sangrando pela direita, texto enorme à esquerda. */
function Salada({ p }: { p: Produto }) {
  return (
    <div className="group relative flex flex-1 flex-col lg:block">
      <div className="absolute inset-x-0 top-0 h-[58%] lg:inset-y-0 lg:left-auto lg:h-full lg:w-[66%]">
        <Image
          src="/images/destaques/ed-salada-estudio.webp" alt={`${p.nome}: ${p.descricao}`} fill sizes="(min-width: 1024px) 66vw, 100vw" quality={85}
          className="object-cover object-[50%_70%] transition-transform duration-[1.2s] ease-prensa group-hover:scale-[1.035] [mask-image:linear-gradient(to_bottom,black_82%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_11%)]"
        />
      </div>
      <div className="margem relative z-10 mt-auto flex flex-col justify-end pb-8 lg:absolute lg:inset-0 lg:w-[62%] lg:justify-center lg:pb-0 lg:pt-16">
        <p className="mb-3 w-fit -rotate-2 rounded-md bg-cheddar px-3 py-1 font-bold">{p.selo}</p>
        <TituloPrensado as="h3" texto={p.nome} className="text-[clamp(3.4rem,17vw,5.5rem)] leading-[0.92]! lg:max-w-[4em] lg:text-[clamp(5rem,9.6vw,11rem)]" />
        <div className="mt-4 flex items-end justify-between gap-6 lg:mt-7 lg:block">
          <p className="max-w-[24rem] text-[1.02rem] leading-snug lg:text-lg">{p.descricao}</p>
          <Preco valor={p.preco} className="text-[2rem] lg:mt-6 lg:text-[3.4rem]" />
        </div>
        <Botao href={conhecer(p)} tom="tinta" tamanho="g" className="mt-6 self-start max-sm:w-full" sobre={p.nome}>CONHECER HAMBÚRGUER</Botao>
      </div>
    </div>
  );
}

/** Nome de parede a parede atrás do burger recortado. */
function Bacon({ p }: { p: Produto }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [130, 0, 0]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [8, 0]);
  return (
    <div ref={ref} className="group relative flex flex-1 flex-col justify-between pt-20 lg:pt-24">
      <div className="relative my-auto">
        <TituloPrensado as="h3" texto={p.nome} className="text-center text-[25vw] leading-[0.84]! text-tinta lg:text-[15.4vw]" />
        <motion.div style={{ y, rotate }} className="relative mx-auto -mt-[14vw] w-[min(92vw,48svh)] sm:w-[min(80vw,56svh)] lg:-mt-[8.5vw] lg:w-[min(47vw,74svh)]">
          <Image src="/images/destaques/ed-bacon.webp" alt={`${p.nome}: ${p.descricao}`} width={1003} height={725} sizes="(min-width: 1024px) 47vw, 90vw" quality={85} className="sombra-chapa h-auto w-full transition-transform duration-[1.2s] ease-prensa group-hover:scale-[1.04]" />
        </motion.div>
      </div>
      <div className="margem z-10 grid items-end gap-5 pb-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:grid-cols-[1fr_auto] lg:pb-12">
        <div className="flex items-end justify-between gap-6 lg:block">
          <p className="max-w-80 text-[1.02rem] font-medium leading-snug lg:text-lg">{p.descricao}</p>
          <Preco valor={p.preco} className="text-[2rem] lg:mt-4 lg:text-[3.4rem]" />
        </div>
        <Botao href={conhecer(p)} tom="tinta" tamanho="g" className="max-sm:w-full max-lg:justify-self-start" sobre={p.nome}>CONHECER HAMBÚRGUER</Botao>
      </div>
    </div>
  );
}

/** Cena real da cozinha em tela cheia. */
function Camarao({ p }: { p: Produto }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.6], [1.22, 1.02]);
  return (
    <div ref={ref} className="group relative flex flex-1 flex-col justify-end">
      <motion.div style={{ scale }} className="absolute inset-0 origin-[62%_60%] max-lg:bottom-[24%]">
        <Image src="/images/destaques/ed-camarao-cozinha.webp" alt={`${p.nome}: ${p.descricao}`} fill sizes="(min-width: 1024px) 100vw, 150vw" quality={85} className="object-cover object-[58%_70%]" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,#161616_24%,#161616cc_40%,transparent_66%)] lg:bg-[linear-gradient(to_top,#161616f2_4%,#16161699_26%,transparent_58%),linear-gradient(to_right,#161616b3,transparent_48%)]" />
      <div className="margem relative z-10 pb-8 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:pb-14">
        <div>
          <TituloPrensado as="h3" texto={p.nome} className="text-[clamp(3rem,14.5vw,5.5rem)] leading-[0.98]! lg:text-[clamp(5rem,9.2vw,11rem)]" />
          <p className="mt-4 max-w-md text-[1.02rem] leading-snug text-white/90 lg:mt-6 lg:text-lg">{p.descricao}</p>
        </div>
        <div className="mt-5 flex flex-col gap-5 lg:mt-0 lg:items-end">
          <Preco valor={p.preco} className="text-[2.4rem] text-cheddar lg:text-[4.4rem]" />
          <Botao href={conhecer(p)} tom="claro" tamanho="g" sobre={p.nome}>CONHECER HAMBÚRGUER</Botao>
        </div>
      </div>
    </div>
  );
}
