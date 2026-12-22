import { Plus } from "lucide-react";
import Image from "next/image";
import { BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import type { Produto } from "@/data/cardapio";

const fundos = ["bg-coral", "bg-cheddar", "bg-[#c6cf9d]"];

/** Produtos com foto de cena; os demais são recortes sobre cor. */
export const ehFoto = (p: Produto) => /^(combo|batata|almofada)/.test(p.id);

/** Cartão de produto. Toque abre a ficha com os ingredientes; PEDIR vai direto ao item na plataforma. */
export function Cartao({ p, i, largo, abrir }: { p: Produto; i: number; largo?: boolean; abrir: (p: Produto) => void }) {
  const foto = ehFoto(p);
  const lata = p.ingredientes.length === 0;
  return (
    <article className={`group relative flex flex-col overflow-hidden rounded-t-[2.2rem] rounded-b-xl bg-white text-tinta lg:rounded-t-[3.4rem] ${largo ? "col-span-2" : ""}`}>
      <div className={`relative overflow-hidden ${foto ? "bg-coral" : fundos[i % 3]} ${largo ? "aspect-[2/1.1] lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-square lg:aspect-[1/0.86]"}`}>
        <Image
          src={p.imagem} alt="" fill sizes={largo ? "(min-width: 1024px) 46vw, 92vw" : "(min-width: 1024px) 23vw, 46vw"} quality={85}
          className={`transition-transform duration-600 ease-prensa group-hover:scale-[1.07] ${foto ? "object-cover object-[50%_60%]" : `sombra-chapa object-contain group-hover:-rotate-3 ${largo ? "p-[2%] lg:p-0" : "p-[9%]"}`}`}
        />
        {p.selo && <span className="absolute left-3 top-3 z-10 -rotate-3 rounded-md bg-tinta px-2.5 py-1 text-[0.8rem] font-bold text-white lg:left-5 lg:top-5 lg:text-[0.95rem]">{p.selo}</span>}
      </div>
      <div className={`flex flex-col gap-3 p-3.5 lg:p-6 ${largo ? "" : "flex-1"}`}>
        <h3 className="titulo text-[clamp(1.02rem,4.3vw,1.5rem)] leading-[1.08]! lg:text-[1.5rem]">
          {lata ? p.nome : <button type="button" onClick={() => abrir(p)} aria-label={`${p.nome}: ver o que vai`} className="text-left after:absolute after:inset-0">{p.nome}</button>}
        </h3>
        <div className={`mt-auto flex items-end justify-between gap-1.5 ${lata ? "flex-wrap" : ""}`}>
          <Preco valor={p.preco} aPartirDe={p.aPartirDe} className="gap-0.5 text-[1.3rem] text-brasa lg:text-[1.8rem]" />
          {!lata && <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-tinta text-white sm:hidden"><Plus className="size-5" /></span>}
          <BotaoPedir item={p.id} tom="tinta" tamanho="p" className={`relative z-10 ${lata ? "" : "max-sm:hidden!"}`} sobre={p.nome}>PEDIR</BotaoPedir>
        </div>
      </div>
    </article>
  );
}
