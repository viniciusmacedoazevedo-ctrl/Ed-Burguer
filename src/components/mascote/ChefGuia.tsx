"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

/**
 * Chef Ed: a mascote original vestida para a cozinha.
 * Fala pouco: aparece só nos trechos marcados com data-chef,
 * uma vez cada, fica alguns segundos e some.
 */
const falas = {
  favoritos: { texto: "Esse aqui é um dos favoritos da galera!", acao: "Ver os três de perto", href: "/destaques" },
  cardapio: { texto: "Tá esperando o quê? Conheça nosso cardápio!", acao: "Abrir o cardápio", href: "/cardapio" },
  pedir: { texto: "Deu fome? Peça agora!", acao: "Fazer meu pedido", href: site.pedidos },
} as const;

type Fala = keyof typeof falas;

const DURACAO = 5500;
const ditas = new Set<Fala>();

export function ChefGuia() {
  const rota = usePathname();
  const [fala, setFala] = useState<Fala | null>(null);

  useEffect(() => {
    setFala(null);
    const olho = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          const chave = (e.target as HTMLElement).dataset.chef as Fala;
          if (!e.isIntersecting || ditas.has(chave)) continue;
          ditas.add(chave);
          setFala(chave);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    document.querySelectorAll("[data-chef]").forEach((el) => olho.observe(el));
    return () => olho.disconnect();
  }, [rota]);

  useEffect(() => {
    if (!fala) return;
    const t = setTimeout(() => setFala(null), DURACAO);
    return () => clearTimeout(t);
  }, [fala]);

  const atual = fala && falas[fala];

  return (
    <div className="pointer-events-none fixed bottom-0 left-0 z-40 p-3 sm:p-6" aria-live="polite">
      <AnimatePresence>
        {atual && (
          <motion.div
            key={fala}
            initial={{ y: "120%" }} animate={{ y: 0 }} exit={{ y: "130%" }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="pointer-events-auto flex items-end"
          >
            <span className="grid size-20 shrink-0 place-items-start overflow-hidden rounded-full border-4 border-tinta bg-coral sm:size-24">
              <Image src="/marca/chef-aceno.svg" alt="" width={1010} height={1370} unoptimized className="ml-[-24%] mt-[-16%] h-auto w-[142%] max-w-none" />
            </span>
            <div className="relative -ml-2 mb-3 max-w-60 rounded-2xl rounded-bl-sm border-2 border-tinta bg-white py-3 pl-4 pr-10 text-[0.98rem] leading-snug">
              <p>{atual.texto}</p>
              <Link
                href={atual.href} onClick={() => setFala(null)}
                {...(atual.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="mt-1 inline-block py-1 font-bold text-brasa underline decoration-2 underline-offset-4"
              >
                {atual.acao}
              </Link>
              <button type="button" onClick={() => setFala(null)} aria-label="Dispensar o Chef Ed" className="absolute right-0 top-0 grid size-10 place-items-center">
                <X className="size-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
