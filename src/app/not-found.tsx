import { ChefEd } from "@/components/mascote/ChefEd";
import { Botao } from "@/components/ui/Botao";
import { TituloPrensado } from "@/components/ui/TituloPrensado";

export default function NaoEncontrada() {
  return (
    <section className="margem grid min-h-svh content-center justify-items-start gap-6 bg-tinta pt-24 text-white">
      <ChefEd pose="parado" humor="surpreso" className="block w-56 lg:w-72" />
      <TituloPrensado as="h1" texto="Essa página não está no cardápio." className="max-w-[10em] text-[clamp(2.4rem,8vw,6rem)]" />
      <Botao href="/cardapio" tamanho="g">CONHEÇA NOSSO CARDÁPIO</Botao>
    </section>
  );
}
