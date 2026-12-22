"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { BotaoPedir, Botao } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { burgers } from "@/data/cardapio";
import { useReduzido } from "@/lib/useReduzido";

const p = burgers.find((b) => b.id === "ed-sertanejo")!;

/** O lado potiguar: carne de sol e queijo coalho sob o sol de xilogravura. */
export function Sertanejo() {
  const ref = useRef<HTMLElement>(null);
  const reduzido = useReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduzido ? ["0%", "0%"] : ["-7%", "7%"]);
  return (
    <section ref={ref} className="relative overflow-clip bg-[#f49a22] text-tinta lg:min-h-svh">
      <motion.div style={{ y }} className="relative aspect-[4/5] w-full lg:absolute lg:inset-x-0 lg:inset-y-[-8%] lg:aspect-auto">
        <Image src="/images/campanha/sertanejo-p.webp" alt={`${p.nome}: ${p.descricao}`} fill sizes="100vw" quality={85} className="object-cover object-top lg:hidden" />
        <Image src="/images/campanha/sertanejo-l.webp" alt={`${p.nome}: ${p.descricao}`} fill sizes="100vw" quality={85} className="object-cover object-[70%_60%] max-lg:hidden" />
      </motion.div>
      <div className="margem relative z-10 -mt-[16vw] pb-16 lg:mt-0 lg:flex lg:min-h-svh lg:w-[52%] lg:flex-col lg:justify-center lg:pb-0">
        <TituloPrensado texto="Tem sotaque daqui." className="text-[14.5vw] leading-[0.92]! lg:text-[7.4vw]" />
        <Surgir>
          <p className="mt-5 max-w-sm text-lg font-semibold leading-snug lg:mt-8 lg:text-2xl">Carne de sol, queijo coalho e cream cheese. {p.nome}.</p>
          <div className="mt-6 flex flex-wrap items-end gap-x-7 gap-y-5">
            <Preco valor={p.preco} className="text-[3rem] lg:text-[4.4rem]" />
            <BotaoPedir tom="tinta" tamanho="g" sobre={p.nome}>PEDIR ED SERTANEJO</BotaoPedir>
          </div>
          <Botao href="/cardapio#burgers" tom="vazado" className="mt-4">VER TODOS OS BURGERS</Botao>
        </Surgir>
      </div>
    </section>
  );
}
