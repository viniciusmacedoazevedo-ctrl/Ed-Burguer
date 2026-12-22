"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { DetalheProduto } from "@/components/produtos/DetalheProduto";
import { ehFoto } from "@/components/produtos/Cartao";
import { Botao } from "@/components/ui/Botao";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { acompanhamentos, bebidas, burgers, combosBurger, combosDividir, combosSmash, smash, type Produto } from "@/data/cardapio";

/** `capa`: qual produto aparece na foto quando a aba abre. */
const abas = [
  { id: "burgers", nome: "Burgers", produtos: burgers, capa: 6 },
  { id: "smash", nome: "Smash", produtos: smash, capa: 1 },
  { id: "combos", nome: "Combos", produtos: [...combosSmash, ...combosBurger, ...combosDividir], capa: 0 },
  { id: "acompanhamentos", nome: "Acompanhamentos", produtos: acompanhamentos, capa: 1 },
  { id: "bebidas", nome: "Bebidas", produtos: bebidas, capa: 0 },
];

/** O cardápio em lista, com uma foto só: a do produto apontado. */
export function CardapioHome() {
  const [n, setN] = useState(0);
  const [visto, setVisto] = useState(abas[0].capa);
  const [ficha, setFicha] = useState<Produto | null>(null);
  const fechar = useCallback(() => setFicha(null), []);
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);
  const aba = abas[n];
  const p = aba.produtos[visto];

  const trocar = (i: number) => { setN(i); setVisto(abas[i].capa); };
  const tecla = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const novo = (n + d + abas.length) % abas.length;
    trocar(novo);
    botoes.current[novo]?.focus();
  };

  return (
    <section id="cardapio" aria-labelledby="titulo-cardapio" className="relative bg-gelo pb-20 pt-20 text-tinta lg:pb-32 lg:pt-32">
      <div className="margem mx-auto max-w-[100rem]">
        <div id="titulo-cardapio"><TituloPrensado texto="Uma mordida e você entende." className="max-w-[9em] text-[10.4vw] leading-[0.96]! lg:text-[5.6vw]" /></div>

        <div className="sem-barra -mx-5 mt-8 overflow-x-auto px-5 lg:mt-11">
          <div role="tablist" aria-label="Categorias" onKeyDown={tecla} className="flex w-max gap-1 rounded-t-3xl rounded-b-xl bg-tinta p-1.5 text-white">
            {abas.map((a, i) => (
              <button
                key={a.id} ref={(el) => { botoes.current[i] = el; }} type="button" role="tab" id={`cat-${a.id}`} aria-selected={i === n} aria-controls="lista-cardapio" tabIndex={i === n ? 0 : -1}
                onClick={() => trocar(i)} className={`relative min-h-12 whitespace-nowrap px-5 font-bold transition-colors duration-200 lg:px-7 lg:text-lg ${i === n ? "text-tinta" : "hover:text-cheddar"}`}
              >
                {i === n && <motion.span layoutId="aba-cardapio" className="absolute inset-0 rounded-t-2xl rounded-b-md bg-cheddar" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                <span className="relative">{a.nome}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="lista-cardapio" role="tabpanel" aria-labelledby={`cat-${aba.id}`} className="mt-7 grid gap-x-16 gap-y-6 lg:mt-12 lg:grid-cols-[1fr_1.15fr]">
          <div className="lg:order-2">
            <div className="pao-grande relative aspect-[1.25] overflow-hidden bg-coral lg:sticky lg:top-28 lg:aspect-auto lg:h-[min(36rem,72svh)]">
              <AnimatePresence initial={false}>
                <motion.div key={p.id} aria-hidden className="absolute inset-0" initial={{ opacity: 0, y: "12%", scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ type: "spring", stiffness: 240, damping: 20 }}>
                  <Image src={p.imagem} alt="" fill sizes="(min-width: 1024px) 48vw, 92vw" quality={85} className={ehFoto(p) ? "object-cover object-[50%_60%]" : "sombra-chapa object-contain p-[8%]"} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div>
            <ul className={aba.produtos.length > 8 ? "lg:columns-1" : ""}>
              {aba.produtos.map((d, i) => (
                <li key={d.id} className="border-b-2 border-tinta/20">
                  <button
                    type="button" onClick={() => { setVisto(i); setFicha(d); }} onPointerEnter={(e) => e.pointerType === "mouse" && setVisto(i)} onFocus={() => setVisto(i)}
                    className={`group flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left transition-[padding,color] duration-300 ease-prensa ${aba.produtos.length > 8 ? "lg:py-2" : "lg:py-4"} ${i === visto ? "lg:pl-3 lg:text-brasa" : ""}`}
                  >
                    <span className={`titulo text-[1.22rem] leading-[1.1]! ${aba.produtos.length > 8 ? "lg:text-[1.45rem]" : "lg:text-[1.9rem]"}`}>{d.nome}<span className="sr-only">: ver detalhes</span></span>
                    <span className="shrink-0 text-lg font-bold lg:text-xl">{d.aPartirDe && <span className="text-sm font-semibold lg:text-base">desde </span>}R$ {d.preco}</span>
                  </button>
                </li>
              ))}
            </ul>
            <Botao href="/cardapio" tom="tinta" tamanho="g" className="mt-8 max-sm:w-full">CARDÁPIO COMPLETO</Botao>
          </div>
        </div>
      </div>
      {ficha && <DetalheProduto key={ficha.id} produto={ficha} aoFechar={fechar} />}
    </section>
  );
}
