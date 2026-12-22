"use client";

import { useId } from "react";

/** Texto que corre em círculo. */
export function AnelTexto({ texto, tamanho, className = "", raio = 170 }: { texto: string; tamanho: number; className?: string; raio?: number }) {
  const id = useId();
  return (
    <svg aria-hidden viewBox="-200 -200 400 400" className={className} fill="currentColor">
      <path id={id} d={`M0 ${-raio}A${raio} ${raio} 0 1 1 -0.1 ${-raio}`} fill="none" />
      <text fontSize={tamanho} style={{ fontFamily: "var(--font-titulo)" }}><textPath href={`#${id}`} textLength={2 * Math.PI * raio - 2}>{texto}</textPath></text>
    </svg>
  );
}
