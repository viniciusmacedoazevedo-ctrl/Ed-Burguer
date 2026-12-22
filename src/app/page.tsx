import { CardapioHome } from "@/components/home/CardapioHome";
import { CombosHome } from "@/components/home/CombosHome";
import { EdEscolhe } from "@/components/home/EdEscolhe";
import { Faixa } from "@/components/home/Faixa";
import { Hero } from "@/components/home/Hero";
import { InstagramSecao } from "@/components/home/InstagramSecao";
import { Localizacao } from "@/components/home/Localizacao";
import { Sertanejo } from "@/components/home/Sertanejo";
import { Trio } from "@/components/home/Trio";

export default function Inicio() {
  return (
    <>
      <Hero />
      <Trio />
      <EdEscolhe />
      <Faixa />
      <CardapioHome />
      <Sertanejo />
      <CombosHome />
      <InstagramSecao />
      <Localizacao />
    </>
  );
}
