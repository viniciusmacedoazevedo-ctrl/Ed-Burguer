import { Bike } from "lucide-react";
import { Dividir } from "@/components/produtos/Dividir";
import { Botao } from "@/components/ui/Botao";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { combosDividir } from "@/data/cardapio";

/** Só o par: Casal e Amigos. Os outros combos moram em /combos. */
export function CombosHome() {
  return (
    <section data-ed="pedir" aria-labelledby="titulo-combos" className="margem relative overflow-clip bg-cheddar py-20 text-tinta lg:py-28">
      <div className="mx-auto max-w-[100rem]">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 lg:mb-14">
          <div id="titulo-combos"><TituloPrensado texto="Fome dividida, conta também." className="max-w-[9em] text-[10.4vw] leading-[0.96]! lg:text-[5.2vw]" /></div>
          <p className="flex items-center gap-2 text-lg font-semibold lg:pb-1"><Bike className="size-6" aria-hidden /> Só no delivery.</p>
        </div>
        <Dividir produtos={combosDividir} />
        <div className="mt-14 flex justify-center lg:mt-16"><Botao href="/combos" tom="vazado" tamanho="g" className="max-sm:w-full">VER TODOS OS COMBOS</Botao></div>
      </div>
    </section>
  );
}
