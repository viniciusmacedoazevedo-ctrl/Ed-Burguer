import type { Metadata } from "next";
import { Topo } from "@/components/layout/Topo";
import { Cardapio } from "@/components/produtos/Cardapio";

export const metadata: Metadata = {
  title: "Cardápio completo",
  description: "Cardápio da Ed Burger em Natal/RN com preços: smash de 75g a partir de R$ 22, burgers de 150g a partir de R$ 30, combos, batatas e bebidas.",
  alternates: { canonical: "/cardapio" },
};

export default function PaginaCardapio() {
  return (
    <>
      <Topo titulo="Cardápio" pose="acena" descricaoEd="Chef Ed dando as boas-vindas ao cardápio" />
      <Cardapio />
    </>
  );
}
