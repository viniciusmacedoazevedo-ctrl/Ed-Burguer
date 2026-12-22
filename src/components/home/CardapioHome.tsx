"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ehFoto } from "@/components/produtos/Cartao";
import { Botao, BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { acompanhamentos, bebidas, burgers, combosBurger, combosSmash, smash } from "@/data/cardapio";
import { useReduzido } from "@/lib/useReduzido";

const abas = [
  { id: "burgers", nome: "Burgers", produtos: burgers },
  { id: "smash", nome: "Smash", produtos: smash },
  { id: "combos", nome: "Combos", produtos: [...combosSmash, ...combosBurger] },
  { id: "acompanhamentos", nome: "Acompanhamentos", produtos: acompanhamentos },
  { id: "bebidas", nome: "Bebidas", produtos: bebidas },
];
const cores = ["#d9643f", "#f6b02c", "#c6cf9d"];

/**
 * Cardápio de escolher com o olho: todas as fotos à mostra, e a tocada sobe
 * para o palco com preço, ingredientes e pedido. No palco dá para arrastar.
 */
export function CardapioHome() {
  const reduzido = useReduzido();
  const [n, setN] = useState(0);
  const [i, setI] = useState(3);
  const [sentido, setSentido] = useState(1);
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);
  const trilho = useRef<HTMLUListElement>(null);
  const { id, produtos } = abas[n];
  const p = produtos[i];
  const foto = ehFoto(p);
  const cor = foto ? cores[0] : cores[i % 3];

  const trocar = (novo: number) => { setN(novo); setI(0); setSentido(1); };
  const ver = (novo: number, s = novo > i ? 1 : -1) => { setSentido(s); setI((novo + produtos.length) % produtos.length); };

  // No celular, a fila de fotos acompanha o que está no palco.
  useEffect(() => {
    const ul = trilho.current;
    const li = ul?.children[i] as HTMLElement | undefined;
    if (ul && li && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: li.offsetLeft - ul.clientWidth / 2 + li.clientWidth / 2, behavior: "smooth" });
  }, [i, n]);

  const tecla = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const novo = (n + d + abas.length) % abas.length;
    trocar(novo);
    botoes.current[novo]?.focus();
  };

  return (
    <section id="cardapio" aria-labelledby="titulo-cardapio" className="relative overflow-x-clip bg-gelo pb-20 pt-20 text-tinta lg:pb-32 lg:pt-32">
      <div className="margem mx-auto max-w-[100rem]">
        <div id="titulo-cardapio"><TituloPrensado texto="Uma mordida e você entende." className="max-w-[9em] text-[10.4vw] leading-[0.96]! lg:text-[5.6vw]" /></div>

        <div className="sem-barra -mx-5 mt-8 overflow-x-auto px-5 lg:mt-11">
          <div role="tablist" aria-label="Categorias" onKeyDown={tecla} className="flex w-max gap-1 rounded-t-3xl rounded-b-xl bg-tinta p-1.5 text-white">
            {abas.map((a, k) => (
              <button
                key={a.id} ref={(el) => { botoes.current[k] = el; }} type="button" role="tab" id={`cat-${a.id}`} aria-selected={k === n} aria-controls="lista-cardapio" tabIndex={k === n ? 0 : -1}
                onClick={() => trocar(k)} className={`relative min-h-12 whitespace-nowrap px-5 font-bold transition-colors duration-200 lg:px-7 lg:text-lg ${k === n ? "text-tinta" : "hover:text-cheddar"}`}
              >
                {k === n && <motion.span layoutId="aba-cardapio" className="absolute inset-0 rounded-t-2xl rounded-b-md bg-cheddar" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                <span className="relative">{a.nome}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="lista-cardapio" role="tabpanel" aria-labelledby={`cat-${id}`} className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          {/* Todas as fotos da categoria */}
          <ul ref={trilho} key={id} className="sem-barra relative -mx-5 flex gap-2.5 overflow-x-auto px-5 py-1.5 lg:mx-0 lg:grid lg:grid-cols-3 lg:content-start lg:gap-4 lg:overflow-visible lg:p-0 xl:grid-cols-4">
            {produtos.map((d, k) => (
              <motion.li key={d.id} initial={reduzido ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.035, duration: 0.35 }} className="w-24 shrink-0 lg:w-auto">
                <button type="button" onClick={() => ver(k)} aria-pressed={k === i} className="group block w-full text-left">
                  <span
                    className={`relative block aspect-square overflow-hidden rounded-t-[1.6rem] rounded-b-lg transition-[box-shadow,transform] duration-300 ease-prensa lg:rounded-t-[2.2rem] ${k === i ? "shadow-[0_0_0_4px_#161616]" : "group-hover:-translate-y-1"}`}
                    style={{ backgroundColor: ehFoto(d) ? cores[0] : cores[k % 3] }}
                  >
                    <Image src={d.imagem} alt="" fill sizes="(min-width: 1024px) 14vw, 96px" className={`transition-transform duration-500 ease-prensa group-hover:scale-110 ${ehFoto(d) ? "object-cover object-[50%_60%]" : "object-contain p-[7%]"}`} />
                  </span>
                  <span className="mt-1.5 block text-[0.86rem] font-bold leading-tight lg:mt-2.5 lg:text-[1.02rem]">{d.nome}</span>
                  <span className="block text-[0.86rem] font-semibold text-brasa lg:text-[1.02rem]">R$ {d.preco}</span>
                </button>
              </motion.li>
            ))}
          </ul>

          {/* Palco */}
          <div className="min-w-0">
            <div className="relative flex flex-col overflow-hidden rounded-t-[3rem] rounded-b-2xl transition-colors duration-500 lg:sticky lg:top-28 lg:rounded-t-[7rem]" style={{ backgroundColor: cor }}>
              <div className="relative aspect-[1.28] overflow-hidden lg:aspect-auto lg:h-[min(24rem,40svh)]">
                <AnimatePresence initial={false} custom={sentido}>
                  <motion.div
                    key={p.id} custom={sentido} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.7}
                    onDragEnd={(_, g) => { if (Math.abs(g.offset.x) > 50 || Math.abs(g.velocity.x) > 400) ver(i + (g.offset.x < 0 ? 1 : -1), g.offset.x < 0 ? 1 : -1); }}
                    variants={{
                      entra: (s: number) => (reduzido ? { opacity: 0 } : { x: `${s * 90}%`, rotate: foto ? 0 : s * 22, opacity: 0 }),
                      fica: { x: 0, rotate: 0, opacity: 1 },
                      sai: (s: number) => (reduzido ? { opacity: 0 } : { x: `${s * -90}%`, rotate: foto ? 0 : s * -22, opacity: 0 }),
                    }}
                    initial="entra" animate="fica" exit="sai" transition={{ type: "spring", stiffness: 230, damping: 24 }}
                    className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
                  >
                    <Image src={p.imagem} alt={p.nome} fill draggable={false} sizes="(min-width: 1024px) 48vw, 92vw" quality={85} className={`select-none ${foto ? "object-cover object-[50%_60%]" : "sombra-chapa object-contain px-[7%] pt-[7%]"}`} />
                  </motion.div>
                </AnimatePresence>
                {p.selo && <span className="absolute left-5 top-5 z-10 -rotate-3 rounded-md bg-tinta px-3 py-1 text-[0.95rem] font-bold text-white lg:left-1/2 lg:-translate-x-1/2">{p.selo}</span>}
                <button type="button" onClick={() => ver(i - 1, -1)} aria-label="Anterior" className="prensa absolute left-2.5 top-1/2 z-10 -mt-6 grid size-12 place-items-center rounded-full bg-white lg:left-5"><ChevronLeft className="size-6" /></button>
                <button type="button" onClick={() => ver(i + 1, 1)} aria-label="Próximo" className="prensa absolute right-2.5 top-1/2 z-10 -mt-6 grid size-12 place-items-center rounded-full bg-white lg:right-5"><ChevronRight className="size-6" /></button>
              </div>

              <div aria-live="polite" className="relative flex min-h-[17.5rem] flex-col px-5 pb-5 pt-5 lg:min-h-[17rem] lg:px-9 lg:pb-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="titulo text-[1.6rem] leading-[1.02]! lg:text-[clamp(1.8rem,2.5vw,2.7rem)]">{p.nome}</h3>
                  <Preco valor={p.preco} aPartirDe={p.aPartirDe} className="shrink-0 gap-0.5 text-[1.6rem] lg:text-[clamp(1.8rem,2.5vw,2.7rem)]" />
                </div>
                <ul aria-label="O que vai" className="mb-5 mt-4 flex flex-wrap gap-1.5 lg:gap-2">
                  {(p.ingredientes.length ? p.ingredientes : [p.descricao]).map((g) => <li key={g} className="rounded-full border-2 border-tinta/45 px-3 py-0.5 text-[0.92rem] font-semibold lg:text-base">{g}</li>)}
                </ul>
                <BotaoPedir item={p.id} tom="tinta" tamanho="g" className="mt-auto w-full whitespace-normal!" sobre={p.nome}>PEDIR {p.nome.toUpperCase()}</BotaoPedir>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-9 flex justify-center lg:mt-14"><Botao href="/cardapio" tom="vazado" tamanho="g" className="max-sm:w-full">CARDÁPIO COMPLETO</Botao></div>
      </div>
    </section>
  );
}
