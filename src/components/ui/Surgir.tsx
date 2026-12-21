"use client";

import { motion } from "motion/react";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** De onde o elemento entra. */
  de?: "baixo" | "esquerda" | "direita" | "fundo";
  atraso?: number;
};

const origem = {
  baixo: { opacity: 0, y: 48 },
  esquerda: { opacity: 0, x: -80 },
  direita: { opacity: 0, x: 80 },
  fundo: { opacity: 0, scale: 0.86 },
};

export function Surgir({ children, className, de = "baixo", atraso = 0 }: Props) {
  return (
    <motion.div
      className={className}
      initial={origem[de]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay: atraso, ease: [0.2, 0.9, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
