"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Botao } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { burgers } from "@/data/cardapio";

const sertanejo = burgers.find((b) => b.id === "ed-sertanejo")!;

/** Texto com fotos no meio das palavras. Tudo aqui sai do cardápio da casa. */
const manifesto: (string | { foto: string })[] = [
  ..."Aqui o blend é prensadinho na chapa,".split(" "), { foto: "smash-bacon-foto" },
  ..."a cebola crispy é feita na casa".split(" "), { foto: "ed-crispy-foto" },
  ..."e a batata leva tempero rub.".split(" "), { foto: "batata-tradicional" },
  ..."O molho é receita do ED. O resto é com você e as suas duas mãos.".split(" "),
];

export function Experiencia() {
  return (
    <section id="sobre" className="relative overflow-clip bg-gelo">
      <Manifesto />
      <Sertanejo />
    </section>
  );
}

function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  return (
    <div className="margem grid gap-x-12 pt-24 lg:grid-cols-[minmax(0,2.5fr)_minmax(0,1fr)] lg:pt-36">
      <div>
        <h2 className="mb-6 text-xl font-bold lg:mb-8 lg:text-2xl">A experiência Ed Burger</h2>
        <p ref={ref} className="titulo text-[clamp(1.9rem,8.4vw,3rem)] leading-[1.16]! lg:text-[clamp(2.8rem,4.5vw,5.2rem)]">
          {manifesto.map((parte, i) => (
            <Pedaco key={i} avanco={scrollYProgress} inicio={i / manifesto.length} fim={(i + 3) / manifesto.length}>{parte}</Pedaco>
          ))}
        </p>
      </div>
      <Surgir de="fundo" className="relative mt-10 self-end justify-self-end lg:mt-0">
        <p className="relative z-10 mb-3 w-fit max-w-56 rounded-2xl rounded-br-sm border-2 border-tinta bg-white px-5 py-3 text-lg font-semibold leading-snug">Prazer, eu sou o Ed. Na chapa quem manda sou eu.</p>
        <Image src="/marca/chef-aceno.svg" alt="Chef Ed, a mascote da casa vestida de cozinheiro" width={1010} height={1370} unoptimized className="ml-auto h-auto w-52 lg:w-[min(21vw,20rem)]" />
      </Surgir>
    </div>
  );
}

function Pedaco({ children, avanco, inicio, fim }: { children: string | { foto: string }; avanco: MotionValue<number>; inicio: number; fim: number }) {
  const reduzido = useReducedMotion();
  const limite = [Math.min(inicio, 0.97), Math.min(fim, 1)];
  const opacity = useTransform(avanco, limite, [reduzido ? 1 : 0.16, 1]);
  const scaleX = useTransform(avanco, limite, [reduzido ? 1 : 0.2, 1]);
  if (typeof children === "string") return <><motion.span style={{ opacity }}>{children}</motion.span>{" "}</>;
  return (
    <>
      <motion.span style={{ opacity, scaleX }} className="relative inline-block h-[0.92em] w-[1.9em] origin-left overflow-hidden rounded-t-[0.4em] rounded-b-[0.12em] align-[-0.12em]">
        <Image src={`/images/produtos/${children.foto}.webp`} alt="" fill sizes="180px" className="object-cover object-[50%_62%]" />
      </motion.span>{" "}
    </>
  );
}

/** O lado potiguar: carne de sol e queijo coalho, com um sol de xilogravura ao fundo. */
function Sertanejo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  return (
    <div ref={ref} data-chef="cardapio" className="margem relative mt-20 grid items-center gap-x-10 gap-y-6 pb-24 lg:mt-10 lg:grid-cols-[1.25fr_1fr] lg:pb-36">
      <div className="relative -mx-[4vw] grid place-items-center lg:-ml-[9vw] lg:mr-0">
        <motion.div aria-hidden style={{ rotate }} className="absolute aspect-square w-full lg:w-[104%]">
          <Image src="/marca/sol.svg" alt="" fill unoptimized />
        </motion.div>
        <motion.div style={{ y }} className="relative w-[84%] py-[16%]">
          <Image src="/images/destaques/ed-sertanejo.webp" alt={`${sertanejo.nome}: ${sertanejo.descricao}`} width={1285} height={966} sizes="(min-width: 1024px) 50vw, 84vw" quality={85} className="sombra-chapa h-auto w-full" />
        </motion.div>
      </div>
      <div>
        <TituloPrensado texto="Tem burger com sotaque daqui." className="text-[clamp(2.4rem,10vw,3.6rem)] lg:text-[clamp(3rem,4.9vw,5.6rem)]" />
        <p className="mt-6 max-w-md text-lg lg:text-xl">Carne de sol desfiada, queijo coalho e cream cheese em cima de 150g de blend. O ED Sertanejo é Rio Grande do Norte dentro do brioche.</p>
        <Preco valor={sertanejo.preco} className="mt-6 text-[2.6rem] lg:text-[3.4rem]" />
        <div className="mt-7"><Botao href="/cardapio#burgers" tom="tinta" tamanho="g">VER OS BURGERS DE 150G</Botao></div>
      </div>
    </div>
  );
}
