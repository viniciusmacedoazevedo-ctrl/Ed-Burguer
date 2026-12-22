"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { avaliacoes, google, type Avaliacao } from "@/data/avaliacoes";
import { site } from "@/data/site";
import { useReduzido } from "@/lib/useReduzido";

const giros = [-1.6, 1.1, -0.7, 1.4, -1.2, 0.8];

const Estrelas = ({ className = "" }: { className?: string }) => (
  <span aria-hidden className={`flex gap-0.5 ${className}`}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-[1em] fill-current" strokeWidth={0} />)}</span>
);

/** Avaliações do Google como comandas presas no trilho da cozinha. */
export function Avaliacoes() {
  return (
    <section id="avaliacoes" aria-labelledby="titulo-avaliacoes" className="relative overflow-clip bg-tinta pb-12 pt-24 text-white lg:pb-32 lg:pt-36">
      <div className="margem mx-auto max-w-[100rem]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div id="titulo-avaliacoes"><TituloPrensado texto="Quem mordeu, contou." className="max-w-[7em] text-[12.4vw] leading-[0.95]! lg:text-[6.4vw]" /></div>
          <a href={site.mapa.avaliacoes} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3.5 lg:gap-6">
            <span className="titulo text-[clamp(4rem,20vw,5.4rem)] leading-[0.8]! text-cheddar lg:text-[9rem]">{google.nota}</span>
            <span>
              <Estrelas className="text-2xl text-cheddar lg:text-3xl" />
              <span className="mt-1.5 flex items-center gap-1.5 text-[clamp(0.95rem,4.2vw,1.125rem)] font-bold lg:text-xl"><span className="risco">{google.total} avaliações no Google</span> <ArrowUpRight aria-hidden className="size-5 shrink-0 max-sm:hidden transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              <span className="sr-only"> (abre em nova aba)</span>
            </span>
          </a>
        </div>
      </div>

      <div className="relative mt-12 lg:mt-20">
        <div aria-hidden className="absolute inset-x-0 top-0 z-10 h-5 border-b-4 border-black/40 bg-nevoa lg:h-6" />
        <ul tabIndex={0} aria-label="Avaliações de clientes" className="sem-barra margem mx-auto flex max-w-[100rem] snap-x snap-mandatory scroll-px-5 items-start gap-4 overflow-x-auto overflow-y-clip pb-8 pt-2.5 lg:grid lg:grid-cols-3 lg:gap-x-9 lg:gap-y-12 lg:overflow-visible">
          {avaliacoes.map((a, i) => <Comanda key={a.nome} a={a} i={i} />)}
        </ul>
      </div>
    </section>
  );
}

function Comanda({ a, i }: { a: Avaliacao; i: number }) {
  const reduzido = useReduzido();
  const [antes, depois] = a.texto.split(a.marca);
  return (
    <motion.li
      initial={reduzido ? false : { rotate: giros[i] * 7, y: -50, opacity: 0 }} whileInView={{ rotate: giros[i], y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.15 }}
      whileHover={{ rotate: -giros[i] * 1.5 }} transition={{ type: "spring", stiffness: 120, damping: 9, delay: (i % 3) * 0.06 }}
      className="comanda w-[78vw] max-w-[21rem] shrink-0 origin-top snap-start bg-white px-6 pb-11 pt-11 text-tinta lg:w-auto lg:max-w-none lg:px-8 lg:pb-13 lg:pt-13"
    >
      <figure>
        <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-tinta/30 pb-3.5">
          <Estrelas className="text-[1.35rem] text-coral" /><span className="sr-only">5 de 5 estrelas</span>
          {a.tipo && <span className="font-semibold text-cinza">{a.tipo}</span>}
        </div>
        <blockquote className="mt-4 text-[1.13rem] font-medium leading-normal lg:text-[1.28rem]">
          {antes}<mark className="box-decoration-clone rounded-sm bg-cheddar px-1 py-0.5 text-tinta">{a.marca}</mark>{depois}
        </blockquote>
        <figcaption className="mt-5 text-lg font-bold lg:text-xl">{a.nome}</figcaption>
      </figure>
    </motion.li>
  );
}
