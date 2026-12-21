"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { combosBurger } from "@/data/cardapio";

/** Lista grande à direita comanda a foto fixa à esquerda. No celular, cada linha leva a própria foto. */
export function VitrineCombos() {
  const [ativo, setAtivo] = useState(0);
  const c = combosBurger[ativo];
  return (
    <div className="grid gap-x-14 lg:grid-cols-[1fr_1.1fr]">
      <div className="relative hidden lg:block">
        <div className="sticky top-28">
          <div className="pao-grande relative aspect-[1/1.02] max-h-[76svh] w-full overflow-hidden bg-white">
            <AnimatePresence initial={false}>
              <motion.div key={c.id} className="absolute inset-0" initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.15 }} animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }} exit={{ opacity: 0.99 }} transition={{ duration: 0.65, ease: [0.2, 0.9, 0.25, 1] }}>
                <Image src={c.imagem} alt={`${c.nome}: ${c.descricao}`} fill sizes="45vw" quality={85} className="object-cover object-[50%_60%]" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ul>
        {combosBurger.map((p, i) => (
          <li key={p.id} onPointerEnter={(e) => e.pointerType === "mouse" && setAtivo(i)} onFocus={() => setAtivo(i)} className="border-b-[3px] border-tinta py-7 first:pt-0 lg:py-9 lg:first:pt-4">
            <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 lg:block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[2.6rem] rounded-b-lg bg-gelo lg:hidden">
                <Image src={p.imagem} alt={`${p.nome}: ${p.descricao}`} fill sizes="40vw" className="object-cover object-[45%_60%]" />
              </div>
              <div className="flex flex-col">
                <h3 className={`titulo origin-left text-[clamp(1.25rem,5.6vw,2.2rem)] transition duration-500 ease-prensa lg:text-[clamp(2.2rem,3.4vw,4rem)] ${i === ativo ? "lg:translate-x-3 lg:text-brasa" : ""}`}>{p.nome}</h3>
                <p className="mt-2 leading-snug lg:text-lg">
                  {p.descricao} Carne de {p.peso}.
                  {p.selo && <strong className="mt-1.5 block w-fit rounded bg-cheddar px-2 lg:ml-2 lg:mt-0 lg:inline-block text-[0.85rem]">{p.selo}</strong>}
                </p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4 lg:pt-5">
                  <Preco valor={p.preco} aPartirDe className="gap-1 text-[1.7rem] lg:text-[2.4rem]" />
                  <BotaoPedir tom="tinta" sobre={p.nome}>PEDIR</BotaoPedir>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
