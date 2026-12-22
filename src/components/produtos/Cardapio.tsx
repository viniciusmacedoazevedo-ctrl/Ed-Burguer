"use client";

import { useCallback, useState } from "react";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { categorias, type Produto } from "@/data/cardapio";
import { BarraCategorias } from "./BarraCategorias";
import { DetalheProduto } from "./DetalheProduto";
import { ItemAcompanhamento, ItemBebida, ItemBurger, ItemCombo, ItemDividir } from "./Itens";

const fundos: Record<string, string> = {
  smash: "bg-gelo",
  burgers: "bg-white",
  "combos-smash": "bg-tinta text-white grao",
  "combos-burger": "bg-tinta text-white grao pt-0! lg:pt-0!",
  "para-dividir": "bg-coral",
  acompanhamentos: "bg-tinta text-white grao",
  bebidas: "bg-gelo",
};

export function Cardapio() {
  const [aberto, setAberto] = useState<Produto | null>(null);
  const fechar = useCallback(() => setAberto(null), []);

  return (
    <>
      <BarraCategorias categorias={categorias} />
      {categorias.map((c) => (
        <section key={c.id} id={c.id} aria-labelledby={`t-${c.id}`} data-ed={c.id === "acompanhamentos" ? "pedir" : c.id === "burgers" ? "escolha" : undefined} className={`margem relative overflow-clip py-16 lg:py-28 ${fundos[c.id]}`}>
          <div className="relative z-10 mx-auto max-w-[90rem]">
            <div id={`t-${c.id}`} className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 lg:mb-16">
              <TituloPrensado texto={c.nome} className="text-[clamp(2.3rem,10vw,3.4rem)] lg:text-[clamp(3.6rem,6.4vw,6.6rem)]" />
              <p className="text-lg lg:pb-2 lg:text-xl">{c.nota}</p>
            </div>
            <Lista id={c.id} produtos={c.produtos} abrir={setAberto} />
          </div>
        </section>
      ))}
      {aberto && <DetalheProduto key={aberto.id} produto={aberto} aoFechar={fechar} />}
    </>
  );
}

function Lista({ id, produtos, abrir }: { id: string; produtos: Produto[]; abrir: (p: Produto) => void }) {
  switch (id) {
    case "smash":
      return <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 xl:gap-x-16">{produtos.map((p) => <ItemBurger key={p.id} p={p} aoAbrir={abrir} />)}</div>;
    case "burgers":
      return <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-6 xl:gap-x-10">{produtos.map((p, i) => <div key={p.id} className={`grid ${i < 3 ? "xl:col-span-2" : "xl:col-span-3 xl:mx-[8%]"} ${i === 6 ? "sm:max-xl:col-span-2" : ""}`}><ItemBurger p={p} aoAbrir={abrir} /></div>)}</div>;
    case "para-dividir":
      return <div className="grid gap-20">{produtos.map((p, i) => <Surgir key={p.id} de={i ? "direita" : "esquerda"}><ItemDividir p={p} aoAbrir={abrir} inverte={i % 2 === 1} /></Surgir>)}</div>;
    case "acompanhamentos":
      return <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">{produtos.map((p, i) => <ItemAcompanhamento key={p.id} p={p} aoAbrir={abrir} largo={i === 0 || i === 3 ? false : true} />)}</div>;
    case "bebidas":
      return <div className="grid grid-cols-2 gap-x-0 gap-y-12 sm:grid-cols-4">{produtos.map((p) => <ItemBebida key={p.id} p={p} />)}</div>;
    default:
      return <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2 lg:gap-y-14">{produtos.map((p) => <ItemCombo key={p.id} p={p} aoAbrir={abrir} />)}</div>;
  }
}
