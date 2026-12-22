"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Categoria } from "@/data/cardapio";

/** Navegação fixa que acompanha a categoria visível. */
export function BarraCategorias({ categorias }: { categorias: Pick<Categoria, "id" | "curto">[] }) {
  const [ativa, setAtiva] = useState(categorias[0].id);
  const trilho = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const olho = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAtiva(e.target.id)),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    categorias.forEach((c) => { const el = document.getElementById(c.id); if (el) olho.observe(el); });
    return () => olho.disconnect();
  }, [categorias]);

  useEffect(() => {
    const ul = trilho.current;
    const li = ul?.querySelector<HTMLElement>(`[data-id="${ativa}"]`);
    if (ul && li) ul.scrollTo({ left: li.offsetLeft - ul.clientWidth / 2 + li.clientWidth / 2, behavior: "smooth" });
  }, [ativa]);

  return (
    <nav aria-label="Categorias do cardápio" className="barra-categorias sticky top-0 z-40 bg-coral transition-[top] duration-500 ease-prensa">
      <ul ref={trilho} className="sem-barra relative flex gap-1 overflow-x-auto px-3 py-2 lg:justify-center">
        {categorias.map((c) => (
          <li key={c.id} data-id={c.id} className="shrink-0">
            <a href={`#${c.id}`} aria-current={ativa === c.id ? "true" : undefined} className={`relative flex min-h-11 items-center px-4 font-bold transition-colors duration-300 ${ativa === c.id ? "text-white" : "hover:text-white"}`}>
              {ativa === c.id && <motion.span layoutId="categoria" className="absolute inset-0 rounded-t-2xl rounded-b-md bg-tinta" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{c.curto}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
