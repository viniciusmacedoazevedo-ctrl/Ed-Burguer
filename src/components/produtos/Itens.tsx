import Image from "next/image";
import { BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import type { Produto } from "@/data/cardapio";

type Props = { p: Produto; aoAbrir: (p: Produto) => void };

function Selo({ children }: { children: React.ReactNode }) {
  return <span className="w-fit rounded bg-cheddar px-2 py-0.5 text-[0.82rem] font-bold leading-snug text-tinta">{children}</span>;
}

function VerFicha({ p, aoAbrir }: Props) {
  return (
    <button type="button" onClick={() => aoAbrir(p)} className="min-h-11 font-semibold">
      <span className="risco">Ver ingredientes</span><span className="sr-only"> de {p.nome}</span>
    </button>
  );
}

/** Burger recortado, apoiado na linha grossa da chapa. */
export function ItemBurger({ p, aoAbrir }: Props) {
  return (
    <article className="group flex flex-col">
      <button type="button" onClick={() => aoAbrir(p)} tabIndex={-1} aria-hidden className="relative block border-b-[5px] border-tinta px-[7%]">
        <Image src={p.imagem} alt="" width={800} height={545} sizes="(min-width: 1280px) 28vw, (min-width: 640px) 44vw, 86vw" className="h-auto w-full origin-bottom transition-transform duration-700 ease-prensa group-hover:scale-[1.05]" />
      </button>
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="titulo text-[1.6rem] lg:text-[1.85rem]">{p.nome}</h3>
          <Preco valor={p.preco} className="shrink-0 text-[1.6rem] text-brasa lg:text-[1.85rem]" />
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-2 font-semibold">
          <span>Carne de {p.peso}</span>
          {p.selo && <Selo>{p.selo}</Selo>}
        </div>
        {p.chamada && <p className="mt-2 font-semibold text-brasa">{p.chamada}</p>}
        <p className="mt-2 max-w-[34rem] text-cinza">{p.descricao}</p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <VerFicha p={p} aoAbrir={aoAbrir} />
          <BotaoPedir tom="tinta" sobre={p.nome}>PEDIR</BotaoPedir>
        </div>
      </div>
    </article>
  );
}

/** Combo: foto original de estúdio ao lado do texto. */
export function ItemCombo({ p, aoAbrir }: Props) {
  return (
    <article className="group grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 sm:gap-6">
      <button type="button" onClick={() => aoAbrir(p)} tabIndex={-1} aria-hidden className="relative aspect-[4/5] overflow-hidden rounded-t-[2.6rem] rounded-b-lg bg-gelo sm:aspect-square">
        <Image src={p.imagem} alt="" fill sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover object-[45%_60%] transition-transform duration-700 ease-prensa group-hover:scale-[1.06]" />
      </button>
      <div className="flex min-w-0 flex-col items-start py-1">
        {p.selo && <Selo>{p.selo}</Selo>}
        <h3 className="titulo mt-1.5 text-[clamp(1.2rem,5.4vw,1.6rem)] lg:text-[1.7rem]">{p.nome}</h3>
        <p className="mt-2 leading-snug opacity-85">{p.descricao}</p>
        <p className="mt-1 text-[0.95rem] opacity-85">Carne de {p.peso}</p>
        <div className="mt-auto flex w-full flex-wrap items-end justify-between gap-3 pt-3">
          <Preco valor={p.preco} aPartirDe className="gap-1 text-[1.6rem] text-cheddar lg:text-[1.9rem]" />
          <BotaoPedir sobre={p.nome}>PEDIR</BotaoPedir>
        </div>
      </div>
    </article>
  );
}

/** Combos Casal e Amigos: faixa larga, só delivery. */
export function ItemDividir({ p, aoAbrir, inverte }: Props & { inverte?: boolean }) {
  return (
    <article className="group grid items-center gap-6 lg:grid-cols-2 lg:gap-14">
      <button type="button" onClick={() => aoAbrir(p)} tabIndex={-1} aria-hidden className={`block ${inverte ? "lg:order-2" : ""}`}>
        <Image src={`/images/destaques/${p.id}.webp`} alt="" width={1100} height={660} sizes="(min-width: 1024px) 46vw, 92vw" quality={85} className="sombra-chapa h-auto w-full transition-transform duration-700 ease-prensa group-hover:scale-[1.04]" />
      </button>
      <div>
        <h3 className="titulo text-[clamp(2.2rem,5vw,4.4rem)]">{p.nome}</h3>
        <p className="mt-3 text-xl font-bold">{p.chamada}</p>
        <p className="mt-2 max-w-md">{p.descricao}</p>
        <p className="mt-2 font-semibold">Carne: {p.peso}. Exclusivo para delivery.</p>
        <div className="mt-6 flex flex-wrap items-end gap-x-8 gap-y-4">
          <Preco valor={p.preco} aPartirDe className="gap-1.5 text-[2.8rem] lg:text-[3.6rem]" />
          <BotaoPedir tom="tinta" tamanho="g" sobre={p.nome}>PEDIR {p.nome.toUpperCase()}</BotaoPedir>
        </div>
      </div>
    </article>
  );
}

/** Acompanhamento: foto grande, texto por baixo. */
export function ItemAcompanhamento({ p, aoAbrir, largo }: Props & { largo?: boolean }) {
  const recorte = p.id === "molho-ed";
  return (
    <article className={`group flex flex-col ${largo ? "lg:col-span-7" : "lg:col-span-5"}`}>
      <button type="button" onClick={() => aoAbrir(p)} tabIndex={-1} aria-hidden className={`relative block h-64 overflow-hidden rounded-t-[4rem] rounded-b-lg sm:h-80 lg:h-[27rem] ${recorte ? "bg-coral" : "bg-carvao"}`}>
        <Image src={p.imagem} alt="" fill sizes="(min-width: 1024px) 55vw, 92vw" quality={85} className={`transition-transform duration-1000 ease-prensa group-hover:scale-[1.05] ${recorte ? "sombra-chapa object-contain p-[6%]" : "object-cover object-[50%_45%]"}`} />
      </button>
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="titulo text-[1.5rem] lg:text-[1.9rem]">{p.nome}</h3>
          <Preco valor={p.preco} className="shrink-0 text-[1.6rem] text-cheddar lg:text-[1.9rem]" />
        </div>
        {(p.selo || p.chamada) && <div className="mt-2.5 flex flex-wrap items-center gap-2">{p.selo && <Selo>{p.selo}</Selo>}{p.chamada && <span className="font-semibold">{p.chamada}</span>}</div>}
        <p className="mt-2 max-w-lg text-white/80">{p.descricao}</p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <VerFicha p={p} aoAbrir={aoAbrir} />
          <BotaoPedir sobre={p.nome}>PEDIR</BotaoPedir>
        </div>
      </div>
    </article>
  );
}

/** Bebidas na prateleira. */
export function ItemBebida({ p }: { p: Produto }) {
  return (
    <article className="group flex flex-col items-center text-center">
      <div className="flex w-full justify-center border-b-[5px] border-tinta">
        <Image src={p.imagem} alt="" width={240} height={480} sizes="140px" className="h-44 w-auto origin-bottom transition-transform duration-500 ease-prensa group-hover:-rotate-3 group-hover:scale-105 lg:h-56" />
      </div>
      <h3 className="mt-4 text-lg font-bold leading-tight">{p.nome}</h3>
      <p>{p.descricao}</p>
      <Preco valor={p.preco} className="mt-2 text-[1.5rem]" />
      <BotaoPedir tom="tinta" tamanho="p" className="mt-3" sobre={p.nome}>PEDIR</BotaoPedir>
    </article>
  );
}
