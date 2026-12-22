"use client";

import { animate, motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MascoteViva } from "@/components/mascote/Rosto";
import type { Humor } from "@/components/mascote/Rosto";
import { Botao, BotaoPedir } from "@/components/ui/Botao";
import { useReduzido } from "@/lib/useReduzido";

/** Quanto cada letra de BURGER cede sob o peso do lanche (0 = nada, 1 = tudo). */
const CEDE = [0, 0, 0.1, 0.8, 1, 0.9];
const suave = [0.2, 0.9, 0.25, 1] as const;

/**
 * A logo é a abertura: mascote gigante, nome de parede a parede e o burger
 * que cai em cima das letras. Tudo em --u, que cabe em qualquer tela.
 */
export function Hero() {
  const secao = useRef<HTMLElement>(null);
  const reduzido = useReduzido();
  const queda = useMotionValue(0);
  const prensada = useMotionValue(0);
  const [humor, setHumor] = useState<Humor>("desconfiado");

  useEffect(() => {
    if (reduzido) {
      queda.set(1);
      prensada.set(1);
      setHumor("normal");
      return;
    }
    const a = animate(queda, 1, { duration: 0.5, delay: 0.75, ease: [0.55, 0, 0.9, 0.5] });
    const b = animate(prensada, 1, { type: "spring", stiffness: 300, damping: 10, delay: 1.22 });
    const t1 = setTimeout(() => setHumor("surpreso"), 1150);
    const t2 = setTimeout(() => setHumor("normal"), 2600);
    return () => { a.stop(); b.stop(); clearTimeout(t1); clearTimeout(t2); };
  }, [queda, prensada, reduzido]);

  const { scrollYProgress } = useScroll({ target: secao, offset: ["start start", "end start"] });
  const r = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const k = reduzido ? 0 : 1;
  const peso = useTransform([prensada, r], ([p, v]: number[]) => p * Math.max(0, 1 - v * 2.6 * k));
  const burgerY = useTransform([queda, r], ([q, v]: number[]) => `${(q - 1) * 190 - v * 46 * k}%`);
  const burgerGiro = useTransform([queda, r], ([q, v]: number[]) => (q - 1) * 14 + v * 12 * k);
  const edY = useTransform(r, (v) => `${v * 26 * k}%`);
  const edGiro = useTransform(r, (v) => v * -10 * k);
  const solGiro = useTransform(r, (v) => v * 60 * k);
  const nomeY = useTransform(r, (v) => `${v * 34 * k}%`);

  const clique = () => {
    setHumor("pisca");
    setTimeout(() => setHumor("feliz"), 700);
    setTimeout(() => setHumor("normal"), 2000);
  };

  return (
    <section ref={secao} className="hero relative isolate flex min-h-svh flex-col overflow-clip bg-coral text-tinta">
      <h1 className="sr-only">Ed Burger, hamburgueria artesanal em Natal/RN</h1>
      <motion.div aria-hidden style={{ rotate: solGiro }} className="absolute left-1/2 top-[46%] -z-10 aspect-square w-[max(130vw,130svh)] -translate-x-1/2 -translate-y-1/2 opacity-25">
        <div className="size-full bg-brasa [mask:url(/marca/sol.svg)_center/contain_no-repeat]" />
      </motion.div>

      <div className="relative mx-auto mt-auto w-[calc(var(--u)*100)] max-lg:pt-18 lg:pt-22">
        {/* Primeira linha: ED + mascote (+ burger no desktop) */}
        <div className="relative h-[calc(var(--u)*67)] lg:h-[calc(var(--u)*30)]">
          <motion.p
            initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: reduzido ? 0 : 0.9, ease: suave }}
            className="titulo absolute left-[4%] top-[4%] z-10 max-w-[7.5em] text-[calc(var(--u)*5.1)] leading-[1.06]! lg:left-[3%] lg:top-[3%] lg:max-w-[8em] lg:text-[calc(var(--u)*2.55)]"
          >
            Feito na chapa. Marcado na memória.
          </motion.p>
          <motion.p aria-hidden style={{ y: nomeY }} className="titulo absolute bottom-[-1.5%] left-[3%] text-[calc(var(--u)*21.5)] leading-[0.8]! tracking-[-0.03em]! text-white lg:bottom-0 lg:left-[3.6%] lg:text-[calc(var(--u)*17.6)]">
            {["E", "D"].map((l, i) => <Entra key={l} i={i}>{l}</Entra>)}
          </motion.p>
          <motion.div style={{ y: edY, rotate: edGiro }} className="absolute bottom-[-9%] right-[-3%] z-20 w-[calc(var(--u)*63)] lg:bottom-[-17%] lg:left-[30.5%] lg:right-auto lg:w-[calc(var(--u)*33)]">
            <motion.button
              type="button" onClick={clique} aria-label="Cumprimentar o Ed"
              initial={reduzido ? false : { scale: 0, rotate: -50 }} animate={{ scale: 1, rotate: 4 }} whileHover={{ rotate: -2, scale: 1.03 }} whileTap={{ scale: 0.9, rotate: 10 }}
              transition={{ type: "spring", stiffness: 170, damping: 12, delay: 0.1 }}
              className="block w-full drop-shadow-[0_1.2rem_1.4rem_rgb(60_16_6/0.35)]"
            >
              <MascoteViva humor={humor} className="h-auto w-full" />
            </motion.button>
          </motion.div>
          <motion.div style={{ y: burgerY, rotate: burgerGiro }} className="absolute bottom-[-16.5%] right-[1.6%] z-30 hidden w-[calc(var(--u)*39.5)] will-change-transform lg:block">
            <FotoBurger sizes="41vw" />
          </motion.div>
        </div>

        {/* Segunda linha: BURGER, de ponta a ponta */}
        <motion.p aria-hidden style={{ y: nomeY }} className="titulo relative z-10 flex justify-center pt-[calc(var(--u)*1.6)] text-[calc(var(--u)*17.9)] leading-[0.8]! tracking-[-0.03em]! text-white">
          {"BURGER".split("").map((l, i) => <Letra key={i} letra={l} cede={CEDE[i]} peso={peso} i={i + 2} />)}
        </motion.p>

        {/* No celular o burger entra por baixo do nome */}
        <motion.div initial={reduzido ? false : { y: "70%", rotate: 10, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.7 }} className="relative z-20 mx-auto -mb-[calc(var(--u)*7)] mt-[calc(var(--u)*-1)] w-[calc(var(--u)*84)] lg:hidden">
          <FotoBurger sizes="80vw" />
        </motion.div>
      </div>

      <div className="relative z-10 mt-[calc(var(--u)*2)] bg-tinta text-white max-lg:mt-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: reduzido ? 0 : 0.9, ease: suave }}
          className="margem flex flex-col gap-3 pb-6 pt-[calc(var(--u)*10)] sm:flex-row sm:items-center lg:gap-4 lg:py-5"
        >
          <p className="mr-auto text-lg font-semibold max-lg:sr-only lg:text-xl">Hamburgueria artesanal. Tirol, Natal/RN.</p>
          <BotaoPedir tamanho="g" />
          <Botao href="/cardapio" tom="vazado" tamanho="g">CONHEÇA NOSSO CARDÁPIO</Botao>
        </motion.div>
      </div>
    </section>
  );
}

function FotoBurger({ sizes }: { sizes: string }) {
  return (
    <Image
      src="/images/destaques/ed-salada.webp" alt="ED Salada: pão brioche, molho, cebola roxa, alface, tomate, queijo cheddar e blend de 150g"
      width={1140} height={796} preload quality={85} sizes={sizes} className="h-auto w-full drop-shadow-[0_1.1rem_1rem_rgb(50_12_4/0.45)]"
    />
  );
}

function Entra({ children, i }: { children: React.ReactNode; i: number }) {
  return (
    <motion.span className="inline-block origin-bottom" initial={{ y: "70%", opacity: 0, scaleY: 1.6 }} animate={{ y: 0, opacity: 1, scaleY: 1 }} transition={{ type: "spring", stiffness: 260, damping: 17, delay: 0.12 + i * 0.05 }}>
      {children}
    </motion.span>
  );
}

function Letra({ letra, cede, peso, i }: { letra: string; cede: number; peso: MotionValue<number>; i: number }) {
  const scaleY = useTransform(peso, (p) => 1 - 0.2 * cede * p);
  return <Entra i={i}><motion.span style={{ scaleY }} className="inline-block origin-bottom will-change-transform">{letra}</motion.span></Entra>;
}
