"use client";

import { animate, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Botao, BotaoPedir } from "@/components/ui/Botao";

const LETRAS = ["E", "D", " ", "B", "U", "R", "G", "E", "R"];
/** Quanto cada letra cede sob o burger (0 = nada, 1 = tudo). */
const CEDE = [0, 0.18, 0, 0.92, 1, 1, 0.92, 0.18, 0];

/** O burger cai, prensa o nome da casa e o texto entra na sequência. */
export function Hero() {
  const secao = useRef<HTMLElement>(null);
  const reduzido = useReducedMotion();
  const queda = useMotionValue(0);
  const prensada = useMotionValue(0);

  useEffect(() => {
    if (reduzido) {
      queda.set(1);
      prensada.set(1);
      return;
    }
    const a = animate(queda, 1, { duration: 0.55, delay: 0.15, ease: [0.55, 0, 0.9, 0.5] });
    const b = animate(prensada, 1, { type: "spring", stiffness: 300, damping: 11, delay: 0.68 });
    return () => { a.stop(); b.stop(); };
  }, [queda, prensada, reduzido]);

  // Ao rolar, o burger decola e as letras voltam ao tamanho.
  const { scrollYProgress } = useScroll({ target: secao, offset: ["start start", "end start"] });
  const rolagem = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const peso = useTransform([prensada, rolagem], ([p, r]: number[]) => p * Math.max(0, 1 - r * 2.4));
  const y = useTransform([queda, rolagem], ([q, r]: number[]) => `${(q - 1) * 130 - (reduzido ? 0 : r * 34)}%`);
  const giro = useTransform([queda, rolagem], ([q, r]: number[]) => (q - 1) * 10 + (reduzido ? 0 : r * -9));
  const escala = useTransform(rolagem, (r) => 1 + (reduzido ? 0 : r * 0.08));
  const brilho = useTransform(rolagem, [0, 1], [1, 0.3]);

  const entrar = (atraso: number, x = 0) => ({
    initial: { opacity: 0, x, y: x ? 0 : 24 },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: { duration: 0.75, delay: atraso, ease: [0.2, 0.9, 0.25, 1] as const },
  });

  return (
    <section ref={secao} className="grao relative isolate flex min-h-svh flex-col overflow-clip bg-tinta text-white">
      <motion.div
        aria-hidden style={{ opacity: brilho }}
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_58%_at_50%_58%,#7c3322_0%,#3d1d16_42%,transparent_78%)]"
      />

      <div className="margem relative z-20 grid flex-1 content-start gap-x-8 pt-24 lg:absolute lg:inset-x-0 lg:top-0 lg:grid-cols-[1fr_1fr] lg:pt-[clamp(7rem,15vh,10.5rem)]">
        <motion.h1 {...entrar(0.6, -60)} className="titulo max-w-[13em] text-[clamp(1.9rem,9.2vw,3.4rem)] leading-[1.05] lg:max-w-[8.4em] lg:text-[clamp(2rem,3.35vw,4.2rem)]">
          Seu novo burger favorito tem nome.
          <span className="sr-only"> Ed Burger.</span>
        </motion.h1>
        <motion.div {...entrar(0.75, 60)} className="mt-3 hidden max-w-76 justify-self-end lg:mt-0 lg:block xl:max-w-88">
          <Apoio />
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto mt-auto w-full">
        <motion.div style={{ y, rotate: giro, scale: escala }} className="relative z-10 mx-auto -mb-[4.4vw] w-[min(88vw,52svh)] will-change-transform lg:-mb-[5.2vw] lg:w-[min(46vw,calc((100svh-6rem-9.5vw)*1.43))]">
          <Image
            src="/images/destaques/ed-salada.webp" alt="ED Salada: pão brioche, molho, cebola roxa, alface, tomate, queijo cheddar e blend de 150g"
            width={1178} height={823} preload quality={85} sizes="(min-width: 1024px) 46vw, 94vw"
            className="h-auto w-full drop-shadow-[0_14px_14px_rgb(0_0_0/0.45)]"
          />
        </motion.div>
        <p aria-hidden className="titulo flex justify-center whitespace-pre text-[13.1vw] leading-[0.82] tracking-normal text-coral">
          {LETRAS.map((l, i) => <Letra key={i} letra={l} cede={CEDE[i]} peso={peso} ordem={i} />)}
        </p>
      </div>

      <motion.div {...entrar(0.75)} className="margem relative z-20 pb-7 pt-5 lg:hidden">
        <Apoio />
      </motion.div>
      <div className="hidden h-[1.6vw] lg:block" />
    </section>
  );
}

function Letra({ letra, cede, peso, ordem }: { letra: string; cede: number; peso: MotionValue<number>; ordem: number }) {
  const scaleY = useTransform(peso, (p) => 1.12 - (0.12 + 0.46 * cede) * p);
  if (letra === " ") return <span className="w-[0.22em]" />;
  return (
    <motion.span className="inline-block overflow-clip" initial={{ y: "60%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 0.05 + ordem * 0.03, ease: [0.2, 0.9, 0.25, 1] }}>
      <motion.span style={{ scaleY }} className="inline-block origin-bottom will-change-transform">{letra}</motion.span>
    </motion.span>
  );
}

function Apoio() {
  return (
    <>
      <p className="text-[1.05rem] leading-snug text-white/85 lg:text-xl">Uma experiência artesanal feita para quem leva sabor a sério.</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:mt-6 lg:flex-col lg:items-start">
        <Botao href="/cardapio" tamanho="g">CONHEÇA NOSSO CARDÁPIO</Botao>
        <BotaoPedir tom="vazado" tamanho="g" />
      </div>
    </>
  );
}
