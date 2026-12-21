"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Botao } from "@/components/ui/Botao";
import { IconeInstagram } from "@/components/ui/IconeInstagram";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { site } from "@/data/site";

/** Fotos da casa, não publicações: o feed real está a um toque de distância. */
const fotos = [
  { src: "ed-sertanejo-foto", alt: "ED Sertanejo", x: -154, giro: -13, y: 26 },
  { src: "batata-cheddar-bacon", alt: "Batata Cheddar e Bacon", x: -79, giro: -6, y: 5 },
  { src: "ed-camarao-foto", alt: "ED Camarão", x: 0, giro: 1.5, y: -2 },
  { src: "smash-acebolado-foto", alt: "Smash Acebolado", x: 79, giro: 7, y: 6 },
  { src: "ed-cheddar-foto", alt: "ED Cheddar", x: 154, giro: 14, y: 28 },
];

export function InstagramSecao() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "center 0.6"] });
  const abre = useSpring(scrollYProgress, { stiffness: 90, damping: 18 });
  return (
    <section ref={ref} aria-labelledby="instagram" className="relative overflow-clip bg-coral pb-20 pt-20 lg:pb-28 lg:pt-28">
      <div className="margem flex flex-col items-center text-center">
        <IconeInstagramSelo />
        <div id="instagram"><TituloPrensado texto="Siga o sabor." className="mt-6 text-[clamp(2.4rem,10vw,6.6rem)]" /></div>
        <p className="mt-4 max-w-md text-lg font-medium lg:text-xl">A família Ed Burger também está no Instagram.</p>
      </div>

      <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${site.instagram.usuario} no Instagram (abre em nova aba)`} className="group mt-10 block lg:mt-14">
        <div className="relative mx-auto h-[62vw] max-h-[31rem] w-full sm:h-[44vw] lg:h-[31vw]">
          {fotos.map((f, i) => <Foto key={f.src} {...f} abre={abre} ordem={i} />)}
        </div>
        <span className="titulo relative z-10 -mt-[4.5vw] block text-center text-[12.6vw] leading-none! tracking-[-0.045em]! text-white transition-transform duration-500 ease-prensa [text-shadow:0_0.05em_0_#161616] group-hover:scale-x-[1.02] group-hover:scale-y-[0.9]">
          {site.instagram.usuario}
        </span>
      </a>

      <div className="mt-10 flex justify-center px-5">
        <Botao href={site.instagram.url} tom="tinta" tamanho="g" className="max-sm:w-full lg:min-h-17 lg:px-10 lg:text-xl">
          <IconeInstagram className="size-6" /> VISITAR O PERFIL
        </Botao>
      </div>
    </section>
  );
}

function IconeInstagramSelo() {
  return (
    <motion.span
      initial={{ scale: 0, rotate: -40 }} whileInView={{ scale: 1, rotate: -6 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 260, damping: 14 }}
      className="grid size-24 place-items-center rounded-[1.7rem] bg-white lg:size-32 lg:rounded-[2.2rem]"
    >
      <IconeInstagram cores className="size-16 lg:size-22" />
    </motion.span>
  );
}

function Foto({ src, alt, x, giro, y, abre, ordem }: (typeof fotos)[number] & { abre: MotionValue<number>; ordem: number }) {
  const px = useTransform(abre, (a) => `${-50 + x * a}%`);
  const rotate = useTransform(abre, (a) => giro * a);
  const py = useTransform(abre, (a) => `${y * a}%`);
  return (
    <motion.div style={{ x: px, y: py, rotate, zIndex: 5 - Math.abs(2 - ordem) }} className="absolute left-1/2 top-0 w-[43vw] max-w-[23rem] origin-bottom sm:w-[29vw] lg:w-[23vw]">
      <div className="overflow-hidden rounded-lg border-[0.5rem] border-white bg-white shadow-[0_14px_30px_rgb(22_22_22/0.3)] transition-transform duration-500 ease-prensa lg:border-[0.7rem] lg:hover:-translate-y-5">
        <Image src={`/images/produtos/${src}.webp`} alt={alt} width={640} height={640} sizes="(min-width: 1024px) 23vw, 43vw" className="aspect-[4/5] w-full rounded-sm object-cover" />
      </div>
    </motion.div>
  );
}
