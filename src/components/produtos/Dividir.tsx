import Image from "next/image";
import { BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import type { Produto } from "@/data/cardapio";

/** Combos Casal e Amigos: bandeja grande, só delivery. */
export function Dividir({ produtos }: { produtos: Produto[] }) {
  return (
    <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
      {produtos.map((p) => (
        <article key={p.id} className="group flex flex-col">
          <div className="flex flex-1 items-end">
            <Image src={`/images/destaques/${p.id}.webp`} alt={`${p.nome}: ${p.descricao}`} width={1100} height={660} sizes="(min-width: 1024px) 46vw, 92vw" quality={85} className="sombra-chapa h-auto w-full transition-transform duration-700 ease-prensa group-hover:scale-[1.04]" />
          </div>
          <div className="mt-6 border-t-[5px] border-tinta pt-5">
            <h3 className="titulo text-[clamp(1.9rem,3.4vw,3.2rem)]">{p.nome}</h3>
            <p className="mt-2 text-lg font-bold">{p.chamada}</p>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
              <Preco valor={p.preco} aPartirDe className="gap-1.5 text-[clamp(2.2rem,3.4vw,3.2rem)]" />
              <BotaoPedir item={p.id} tom="tinta" tamanho="g" className="max-sm:w-full" sobre={p.nome}>PEDIR {p.nome.toUpperCase()}</BotaoPedir>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
