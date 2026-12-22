"use client";

import { motion } from "motion/react";

/**
 * Título que chega esticado e é prensado até o tamanho certo,
 * como o blend na chapa. Cada palavra leva a sua prensada.
 */
export function TituloPrensado({ texto, as = "h2", className = "" }: { texto: string; as?: "h1" | "h2" | "h3" | "p"; className?: string }) {
  const Tag = as;
  return (
    <Tag className={`titulo ${className}`} aria-label={texto}>
      <motion.span aria-hidden className="inline" initial="alto" whileInView="prensado" viewport={{ once: true, amount: 0.5 }} transition={{ staggerChildren: 0.08 }}>
        {texto.split(" ").map((palavra, i) => (
          <span key={i}>
            <motion.span
              className="inline-block origin-bottom"
              variants={{
                alto: { scaleY: 1.7, opacity: 0 },
                prensado: { scaleY: 1, opacity: 1, transition: { scaleY: { type: "spring", stiffness: 420, damping: 15 }, opacity: { duration: 0.15 } } },
              }}
            >
              {palavra}
            </motion.span>{" "}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
