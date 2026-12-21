import type { Metadata } from "next";
import Image from "next/image";
import { Cardapio } from "@/components/produtos/Cardapio";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";

export const metadata: Metadata = {
  title: "Cardápio completo",
  description: "Cardápio da Ed Burger em Natal/RN com preços: smash de 75g a partir de R$ 22, burgers de 150g a partir de R$ 30, combos, batatas e bebidas.",
  alternates: { canonical: "/cardapio" },
};

export default function PaginaCardapio() {
  return (
    <>
      <section className="grao relative overflow-clip bg-tinta text-white">
        <div className="margem mx-auto grid grid-cols-[1fr_auto] items-end gap-4 pt-28 lg:pt-36">
          <div className="pb-10 lg:pb-20">
            <TituloPrensado as="h1" texto="Cardápio" className="text-[clamp(2.7rem,12.6vw,5rem)] lg:text-[clamp(6rem,12.5vw,14rem)]" />
            <p className="mt-4 max-w-md text-lg text-white/85 lg:mt-6 lg:text-2xl">Escolha por aqui e peça na nossa página de pedidos.</p>
          </div>
          <Surgir de="direita" className="-mr-3 w-28 self-end sm:w-44 lg:mr-0 lg:w-72">
            <div className="rounded-t-full bg-coral pt-3 lg:pt-6">
              <Image src="/marca/chef-aceno.svg" alt="Chef Ed dando as boas-vindas ao cardápio" width={1010} height={1370} unoptimized className="h-auto w-full" />
            </div>
          </Surgir>
        </div>
      </section>
      <Cardapio />
    </>
  );
}
