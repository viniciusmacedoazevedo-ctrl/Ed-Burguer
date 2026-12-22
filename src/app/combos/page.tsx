import { Bike } from "lucide-react";
import type { Metadata } from "next";
import { Topo } from "@/components/layout/Topo";
import { Dividir } from "@/components/produtos/Dividir";
import { GradeProdutos } from "@/components/produtos/GradeProdutos";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { combosBurger, combosDividir, combosSmash } from "@/data/cardapio";

export const metadata: Metadata = {
  title: "Combos",
  description: "Combos da Ed Burger em Natal/RN: smash, burger de 150g e combos para dividir com batata e bebida, a partir de R$ 44.",
  alternates: { canonical: "/combos" },
};

const titulo = "text-[clamp(1.5rem,8vw,3.2rem)] lg:text-[clamp(3rem,4.8vw,5.4rem)]";

export default function PaginaCombos() {
  return (
    <>
      <Topo titulo="Burger, batata e bebida." pose="joia" descricaoEd="Chef Ed fazendo joinha" />

      <section aria-labelledby="dividir" className="margem bg-cheddar pb-16 pt-32 lg:pb-24 lg:pt-52">
        <div className="mx-auto max-w-[100rem]">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 lg:mb-12">
            <div id="dividir"><TituloPrensado texto="Para dividir" className={titulo} /></div>
            <p className="flex items-center gap-2 text-lg font-semibold lg:pb-1"><Bike className="size-6" aria-hidden /> Só no delivery.</p>
          </div>
          <Dividir produtos={combosDividir} />
        </div>
      </section>

      <section aria-labelledby="combo-smash" className="margem bg-gelo pb-8 pt-16 lg:pb-10 lg:pt-24">
        <div className="mx-auto max-w-[100rem]">
          <div id="combo-smash" className="mb-7 lg:mb-11"><TituloPrensado texto="Combos Smash 75g" className={titulo} /></div>
          <GradeProdutos produtos={combosSmash} />
        </div>
      </section>

      <section aria-labelledby="combo-burger" data-ed="pedir" className="margem bg-gelo pb-20 pt-8 lg:pb-32 lg:pt-10">
        <div className="mx-auto max-w-[100rem]">
          <div id="combo-burger" className="mb-7 lg:mb-11"><TituloPrensado texto="Combos Burger 150g" className={titulo} /></div>
          <GradeProdutos produtos={combosBurger} colunas="lg:grid-cols-3" />
        </div>
      </section>
    </>
  );
}
