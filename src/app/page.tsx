import { CombosHome } from "@/components/home/CombosHome";
import { Experiencia } from "@/components/home/Experiencia";
import { Favoritos } from "@/components/home/Favoritos";
import { Hero } from "@/components/home/Hero";
import { InstagramSecao } from "@/components/home/InstagramSecao";
import { Localizacao } from "@/components/home/Localizacao";

export default function Inicio() {
  return (
    <>
      <Hero />
      <Favoritos />
      <Experiencia />
      <CombosHome />
      <InstagramSecao />
      <Localizacao />
    </>
  );
}
