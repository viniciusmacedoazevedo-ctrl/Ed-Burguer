import { CombosHome } from "@/components/home/CombosHome";
import { Hero } from "@/components/home/Hero";
import { InstagramSecao } from "@/components/home/InstagramSecao";
import { Localizacao } from "@/components/home/Localizacao";
import { Mordida } from "@/components/home/Mordida";
import { Sertanejo } from "@/components/home/Sertanejo";
import { Trio } from "@/components/home/Trio";

export default function Inicio() {
  return (
    <>
      <Hero />
      <Trio />
      <Mordida />
      <Sertanejo />
      <CombosHome />
      <InstagramSecao />
      <Localizacao />
    </>
  );
}
