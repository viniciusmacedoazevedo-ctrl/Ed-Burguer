"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { MascoteViva } from "@/components/mascote/Rosto";
import { DetalheProduto } from "@/components/produtos/DetalheProduto";
import { Botao, BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { acompanhamentos, bebidas, burgers, combosBurger, combosSmash, smash, type Produto } from "@/data/cardapio";

const abas = [
  { id: "burgers", nome: "Burgers", produtos: burgers },
  { id: "smash", nome: "Smash", produtos: smash },
  { id: "combos", nome: "Combos", produtos: [...combosBurger, ...combosSmash] },
  { id: "acompanhamentos", nome: "Acompanhamentos", produtos: acompanhamentos },
  { id: "bebidas", nome: "Bebidas", produtos: bebidas },
];
const fundos = ["bg-coral", "bg-cheddar", "bg-[#c6cf9d]"];

/** O cardápio na própria página: categoria em aba, produto em cartão. */
export function CardapioHome() {
  const [n, setN] = useState(0);
  const [ficha, setFicha] = useState<Produto | null>(null);
  const fechar = useCallback(() => setFicha(null), []);
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);
  const aba = abas[n];

  const tecla = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const novo = (n + d + abas.length) % abas.length;
    setN(novo);
    botoes.current[novo]?.focus();
  };

  return (
    <section id="cardapio" data-ed="escolha" aria-labelledby="titulo-cardapio" className="relative bg-gelo pb-20 pt-24 text-tinta lg:pb-32 lg:pt-36">
      <div className="margem mx-auto max-w-[100rem]">
        <div className="flex flex-col items-center text-center">
          <MascoteViva className="h-28 w-auto lg:h-44" />
          <div id="titulo-cardapio"><TituloPrensado texto="Uma mordida e você entende." className="mt-5 max-w-[10em] text-[10.4vw] leading-[0.96]! lg:text-[5.6vw]" /></div>
        </div>

        <div className="sem-barra -mx-5 mt-9 overflow-x-auto px-5 lg:mt-12">
          <div role="tablist" aria-label="Categorias" onKeyDown={tecla} className="mx-auto flex w-max gap-1 rounded-t-3xl rounded-b-xl bg-tinta p-1.5 text-white">
            {abas.map((a, i) => (
              <button
                key={a.id} ref={(el) => { botoes.current[i] = el; }} type="button" role="tab" id={`cat-${a.id}`} aria-selected={i === n} aria-controls="lista-cardapio" tabIndex={i === n ? 0 : -1}
                onClick={() => setN(i)} className={`relative min-h-12 whitespace-nowrap px-5 font-bold transition-colors duration-200 lg:px-7 lg:text-lg ${i === n ? "text-tinta" : "hover:text-cheddar"}`}
              >
                {i === n && <motion.span layoutId="aba-cardapio" className="absolute inset-0 rounded-t-2xl rounded-b-md bg-cheddar" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                <span className="relative">{a.nome}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="lista-cardapio" role="tabpanel" aria-labelledby={`cat-${aba.id}`} className="mt-8 lg:mt-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul key={aba.id} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.45, ease: [0.2, 0.9, 0.25, 1] }} className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
              {aba.produtos.map((p, i) => <Cartao key={p.id} p={p} fundo={fundos[i % fundos.length]} largo={aba.id === "burgers" && i === 0} abrir={setFicha} />)}
            </motion.ul>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex justify-center lg:mt-14"><Botao href="/cardapio" tom="tinta" tamanho="g">CARDÁPIO COMPLETO</Botao></div>
      </div>
      {ficha && <DetalheProduto key={ficha.id} produto={ficha} aoFechar={fechar} />}
    </section>
  );
}

function Cartao({ p, fundo, largo, abrir }: { p: Produto; fundo: string; largo?: boolean; abrir: (p: Produto) => void }) {
  const foto = /^(combo|batata|almofada)/.test(p.id);
  return (
    <li className={`group relative flex flex-col overflow-hidden rounded-t-[2.2rem] rounded-b-xl bg-white lg:rounded-t-[3.4rem] ${largo ? "col-span-2" : ""}`}>
      <div className={`relative overflow-hidden ${foto ? "bg-coral" : fundo} ${largo ? "aspect-[2/1.1] lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-square lg:aspect-[1/0.86]"}`}>
        <Image
          src={p.imagem} alt="" fill sizes={largo ? "(min-width: 1024px) 46vw, 92vw" : "(min-width: 1024px) 23vw, 46vw"} quality={85}
          className={`transition-transform duration-600 ease-prensa group-hover:scale-[1.09] ${foto ? "object-cover" : `sombra-chapa object-contain group-hover:-rotate-3 ${largo ? "p-[2%] lg:p-0" : "p-[9%]"}`}`}
        />
        {p.selo && <span className="absolute left-3 top-3 z-10 -rotate-3 rounded-md bg-tinta px-2.5 py-1 text-[0.8rem] font-bold text-white lg:left-5 lg:top-5 lg:text-[0.95rem]">{p.selo}</span>}
      </div>
      <div className="flex flex-col gap-3 p-3.5 lg:p-6">
        <h3 className="titulo text-[clamp(1.02rem,4.3vw,1.5rem)] lg:text-[1.55rem]">
          <button type="button" onClick={() => abrir(p)} className="text-left after:absolute after:inset-0">{p.nome}<span className="sr-only">: ver ingredientes</span></button>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2">
          <Preco valor={p.preco} aPartirDe={p.aPartirDe} className="gap-0.5 text-[1.3rem] text-brasa lg:text-[1.8rem]" />
          <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-tinta text-white transition duration-300 group-hover:rotate-90 group-hover:bg-coral group-hover:text-tinta sm:hidden"><Plus className="size-5" /></span>
          <BotaoPedir tom="tinta" tamanho="p" className="relative z-10 max-sm:hidden!" sobre={p.nome}>PEDIR</BotaoPedir>
        </div>
      </div>
    </li>
  );
}
