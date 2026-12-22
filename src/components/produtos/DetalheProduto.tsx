"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import type { Produto } from "@/data/cardapio";

/** Ficha do produto em <dialog> nativo: foco preso, Esc fecha, fundo inerte. */
export function DetalheProduto({ produto, aoFechar }: { produto: Produto; aoFechar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, []);

  const foto = /^(combo-(ed|smash)|batata|almofada)/.test(produto.id);

  return (
    <dialog
      ref={ref} onClose={aoFechar} onClick={(e) => e.target === ref.current && ref.current?.close()} aria-labelledby="ficha-nome"
      className="ficha m-auto max-h-[92dvh] w-[min(94vw,60rem)] overflow-y-auto overscroll-contain rounded-t-[3.5rem] rounded-b-xl bg-white text-tinta backdrop:bg-tinta/80 max-md:mb-0 max-md:w-full max-md:max-w-none max-md:rounded-b-none"
    >
      <div className="grid md:grid-cols-2">
        <div className={`relative grid min-h-64 place-items-center overflow-hidden ${foto ? "bg-gelo" : "bg-coral p-6"}`}>
          <Image
            src={produto.imagem} alt={produto.nome} width={800} height={545} sizes="(min-width: 768px) 30rem, 100vw" quality={85}
            className={foto ? "size-full max-h-[42dvh] object-cover object-[50%_65%] md:max-h-none" : "sombra-chapa h-auto max-h-[34dvh] w-full object-contain md:max-h-96"}
          />
        </div>
        <div className="flex flex-col p-6 pb-8 md:p-9">
          <h3 id="ficha-nome" className="titulo pr-10 text-[2.1rem] md:text-[2.6rem]">{produto.nome}</h3>
          {produto.chamada && <p className="mt-2 text-lg font-semibold text-brasa">{produto.chamada}</p>}
          <h4 className="mt-6 font-bold">O que vai</h4>
          <ul className="mt-1">
            {produto.ingredientes.map((i) => <li key={i} className="border-b border-tinta/15 py-2">{i}</li>)}
          </ul>
          {produto.peso && <p className="mt-4">Peso da carne: <strong>{produto.peso}</strong></p>}
          {produto.soDelivery && <p className="mt-2 font-semibold text-brasa">Disponível só no delivery.</p>}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-7">
            <Preco valor={produto.preco} aPartirDe={produto.aPartirDe} className="gap-1 text-[2.3rem]" />
            <BotaoPedir item={produto.id} tamanho="g" sobre={produto.nome}>PEDIR</BotaoPedir>
          </div>
        </div>
      </div>
      <button type="button" onClick={() => ref.current?.close()} aria-label="Fechar" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-tinta text-white transition-transform duration-300 hover:rotate-90">
        <X className="size-5" />
      </button>
    </dialog>
  );
}
