"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { tracos } from "./tracos";
import { useReduzido } from "@/lib/useReduzido";

export type Humor = "normal" | "pisca" | "surpreso" | "desconfiado" | "feliz";

const mola = { type: "spring", stiffness: 380, damping: 16 } as const;

/** [dy da esquerda, giro da esquerda, dy da direita, giro da direita] */
const sobrancelhas: Record<Humor, [number, number, number, number]> = {
  normal: [0, 0, 0, 0],
  pisca: [26, 5, -34, -3],
  surpreso: [-46, -9, -44, 3],
  desconfiado: [16, 9, -40, -6],
  feliz: [-22, -6, -20, 2],
};

/**
 * O rosto original da logo, vivo: pisca sozinho, olha para o ponteiro e
 * muda a expressão. Desenhado em um sistema de 1340 x 1480 unidades.
 */
export function Rosto({ humor = "normal", olhar = true, contorno = false }: { humor?: Humor; olhar?: boolean; contorno?: boolean }) {
  const id = useId();
  const ref = useRef<SVGGElement>(null);
  const reduzido = useReduzido();
  const [piscando, setPiscando] = useState(false);
  const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 20 });
  const px = useTransform(x, (v) => v * 26);
  const py = useTransform(y, (v) => v * 13);

  useEffect(() => {
    if (reduzido) return;
    let t: ReturnType<typeof setTimeout>;
    const ciclo = () => {
      t = setTimeout(() => {
        setPiscando(true);
        t = setTimeout(() => { setPiscando(false); ciclo(); }, 130);
      }, 2200 + Math.random() * 3200);
    };
    ciclo();
    return () => clearTimeout(t);
  }, [reduzido]);

  useEffect(() => {
    if (!olhar || reduzido || !window.matchMedia("(hover: hover)").matches) return;
    let quadro = 0;
    const seguir = (e: PointerEvent) => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        const r = ref.current?.getBoundingClientRect();
        if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const forca = Math.min(1, d / 260);
        x.set((dx / d) * forca);
        y.set((dy / d) * forca);
      });
    };
    window.addEventListener("pointermove", seguir, { passive: true });
    return () => { window.removeEventListener("pointermove", seguir); cancelAnimationFrame(quadro); };
  }, [olhar, reduzido, x, y]);

  const [ey, er, dy, dr] = sobrancelhas[humor];
  const abre = humor === "surpreso" ? 1.12 : 1;

  return (
    <g ref={ref}>
      {contorno && <image href="/marca/ed-contorno.svg" width="1340" height="1480" />}
      <image href="/marca/ed-rosto.svg" width="1340" height="1480" />
      <Olho id={`${id}e`} d={tracos.olhoEsq} cx={340} cy={668} r={72} px={px} py={py} abertura={piscando || humor === "pisca" ? 0.15 : humor === "desconfiado" ? 0.72 : abre} />
      <Olho id={`${id}d`} d={tracos.olhoDir} cx={748} cy={605} r={84} px={px} py={py} abertura={piscando ? 0.07 : abre} />
      <motion.path d={tracos.sobEsq} fill="#1a1a1a" initial={false} animate={{ y: ey, rotate: er }} transition={mola} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      <motion.path d={tracos.sobDir} fill="#1a1a1a" initial={false} animate={{ y: dy, rotate: dr }} transition={mola} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
    </g>
  );
}

function Olho({ id, d, cx, cy, r, px, py, abertura }: { id: string; d: string; cx: number; cy: number; r: number; px: ReturnType<typeof useTransform<number, number>>; py: ReturnType<typeof useTransform<number, number>>; abertura: number }) {
  return (
    <motion.g initial={false} animate={{ scaleY: abertura }} transition={{ duration: 0.09 }} style={{ transformBox: "fill-box", transformOrigin: "50% 55%" }}>
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={d} fill="#fff" />
        <motion.circle cx={cx} cy={cy} r={r} fill="#1a1a1a" style={{ x: px, y: py }} />
        <path d={d} fill="none" stroke="#1a1a1a" strokeWidth="26" />
      </g>
    </motion.g>
  );
}

/** A logo da casa, com vida: contorno de adesivo e olhos que acompanham o ponteiro. */
export function MascoteViva({ className, humor }: { className?: string; humor?: Humor }) {
  return (
    <svg viewBox="30 20 1290 1440" className={className} role="img" aria-label="Mascote da Ed Burger: rosto barbudo com um sorriso enorme">
      <Rosto contorno humor={humor} />
    </svg>
  );
}
