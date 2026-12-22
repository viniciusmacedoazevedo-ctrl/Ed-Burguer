import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { categorias, combosDividir } from "@/data/cardapio";
import { BarraCategorias } from "./BarraCategorias";
import { Dividir } from "./Dividir";
import { GradeProdutos } from "./GradeProdutos";

export function Cardapio() {
  return (
    <>
      <BarraCategorias categorias={categorias} />
      {categorias.map((c, i) => {
        const dividir = c.id === "para-dividir";
        return (
          <section key={c.id} id={c.id} aria-labelledby={`t-${c.id}`} className={`margem relative scroll-mt-28 py-12 lg:py-20 ${i === 0 ? "pt-14! lg:pt-24!" : ""} ${dividir ? "bg-cheddar" : "bg-gelo"}`}>
            <div className="mx-auto max-w-[100rem]">
              <div id={`t-${c.id}`} className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 lg:mb-11">
                <TituloPrensado texto={c.nome} className="text-[clamp(1.5rem,8vw,3.2rem)] lg:text-[clamp(3rem,4.8vw,5.4rem)]" />
                <p className="text-lg font-medium lg:pb-1">{c.nota}</p>
              </div>
              {dividir ? <Dividir produtos={combosDividir} /> : <GradeProdutos produtos={c.produtos} destaque={c.id === "burgers"} colunas={c.produtos.length === 6 ? "lg:grid-cols-3" : undefined} />}
            </div>
          </section>
        );
      })}
    </>
  );
}
