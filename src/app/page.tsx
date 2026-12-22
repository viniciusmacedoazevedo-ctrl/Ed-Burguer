import { Avaliacoes } from "@/components/home/Avaliacoes";
import { CardapioHome } from "@/components/home/CardapioHome";
import { CombosHome } from "@/components/home/CombosHome";
import { Faixa } from "@/components/home/Faixa";
import { Hero } from "@/components/home/Hero";
import { InstagramSecao } from "@/components/home/InstagramSecao";
import { Localizacao } from "@/components/home/Localizacao";
import { Trio } from "@/components/home/Trio";

export default function Inicio() {
  return (
    <>
      <Hero />
      <Trio />
      <Faixa />
      <Avaliacoes />
      <CardapioHome />
      <CombosHome />
      <InstagramSecao />
      <Localizacao />
    </>
  );
}
