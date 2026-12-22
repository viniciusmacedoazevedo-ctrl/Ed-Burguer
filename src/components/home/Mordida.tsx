"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useId, useRef } from "react";
import { useReduzido } from "@/lib/useReduzido";

/** Contorno de uma mordida: círculo com marcas de dente. */
function dentada(cx: number, cy: number, r: number, dentes = 11, giro = 0) {
  const p = (a: number, q: number) => `${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`;
  const passo = (Math.PI * 2) / dentes;
  let d = `M${p(giro, r)}`;
  for (let i = 0; i < dentes; i++) d += `Q${p(giro + (i + 0.5) * passo, r * 1.2)} ${p(giro + (i + 1) * passo, r)}`;
  return `${d}Z`;
}

// A ordem das bocas deixa sempre um pedaço só, sem lascas soltas.
const paisagem = { w: 1600, h: 900, fonte: 214, linhas: [["UMA", 425], ["MORDIDA", 630]] as const, bocas: [[1588, 182, 291], [1561, 723, 355], [1115, 414, 338], [1154, 29, 341], [1118, 816, 344], [752, 186, 360], [759, 736, 350], [380, 519, 336], [325, 45, 359], [332, 935, 338], [26, 435, 405]] };
const retrato = { w: 600, h: 1200, fonte: 82, linhas: [["UMA", 590], ["MORDIDA", 670]] as const, bocas: [[581, 87, 247], [120, 59, 263], [395, 291, 236], [47, 442, 262], [558, 661, 245], [251, 622, 252], [5, 819, 288], [576, 926, 234], [164, 1005, 277], [545, 1206, 263], [144, 1217, 307]] };

/** O painel é mordido conforme a página rola, e atrás dele aparece o recheio. */
export function Mordida() {
  const ref = useRef<HTMLElement>(null);
  const reduzido = useReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const zoom = useTransform(scrollYProgress, [0, 1], [1.28, 1]);
  const fraseY = useTransform(scrollYProgress, [0.68, 0.86], ["60%", "0%"]);
  const fraseO = useTransform(scrollYProgress, [0.68, 0.8], [0, 1]);

  return (
    <section ref={ref} id="sobre" aria-labelledby="mordida" className={`relative bg-tinta ${reduzido ? "" : "h-[300svh]"}`}>
      <h2 id="mordida" className="sr-only">Uma mordida e você entende.</h2>
      <div aria-hidden className="grao sticky top-0 h-svh overflow-clip">
        <motion.div style={{ scale: reduzido ? 1 : zoom }} className="absolute inset-0 origin-[50%_60%]">
          <Image src="/images/campanha/mordida-l.webp" alt="" fill sizes="100vw" quality={85} className="object-cover portrait:hidden" />
          <Image src="/images/campanha/mordida-p.webp" alt="" fill sizes="100vw" quality={85} className="object-cover landscape:hidden" />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-tinta via-tinta/60 to-transparent" />
        <motion.p style={reduzido ? undefined : { y: fraseY, opacity: fraseO }} className="titulo margem absolute inset-x-0 bottom-[7svh] text-center text-[12.6vw] leading-[0.95]! text-white lg:text-[8.6vw]">
          {reduzido ? "Uma mordida e você entende." : "E você entende."}
        </motion.p>
        {!reduzido && (
          <>
            <Painel {...paisagem} avanco={scrollYProgress} className="portrait:hidden" />
            <Painel {...retrato} avanco={scrollYProgress} className="landscape:hidden" />
          </>
        )}
      </div>
    </section>
  );
}

function Painel({ w, h, fonte, linhas, bocas, avanco, className }: Omit<typeof paisagem, "linhas"> & { linhas: readonly (readonly [string, number])[]; avanco: MotionValue<number>; className: string }) {
  const id = useId();
  const visivel = useTransform(avanco, (v) => (v > 0.74 ? "hidden" : "visible"));
  return (
    <motion.svg style={{ visibility: visivel }} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" className={`absolute inset-0 size-full ${className}`}>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
        <rect width={w} height={h} fill="#fff" />
        {bocas.map(([x, y, r], i) => <Boca key={i} d={dentada(x, y, r, 11 + (i % 3), i)} avanco={avanco} inicio={0.07 + i * 0.057} />)}
      </mask>
      <g mask={`url(#${id})`}>
        <rect width={w} height={h} fill="#f6b02c" />
        {linhas.map(([t, y]) => <text key={t} x={w / 2} y={y} textAnchor="middle" fontSize={fonte} letterSpacing={-fonte * 0.02} fill="#161616" style={{ fontFamily: "var(--font-titulo)" }}>{t}</text>)}
      </g>
    </motion.svg>
  );
}

function Boca({ d, avanco, inicio }: { d: string; avanco: MotionValue<number>; inicio: number }) {
  // A mordida é seca: abre quase de uma vez.
  const scale = useTransform(avanco, [inicio, inicio + 0.022], [0, 1]);
  return <motion.path d={d} fill="#000" style={{ scale, transformBox: "fill-box", transformOrigin: "center" }} />;
}
