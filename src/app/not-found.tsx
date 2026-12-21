import Image from "next/image";
import { Botao } from "@/components/ui/Botao";
import { TituloPrensado } from "@/components/ui/TituloPrensado";

export default function NaoEncontrada() {
  return (
    <section className="margem grid min-h-svh content-center justify-items-start gap-6 bg-tinta pt-24 text-white">
      <Image src="/marca/mascote.svg" alt="" width={138} height={149} unoptimized className="h-32 w-auto" />
      <TituloPrensado as="h1" texto="Essa página não está no cardápio." className="max-w-[10em] text-[clamp(2.4rem,8vw,6rem)]" />
      <Botao href="/cardapio" tamanho="g">CONHEÇA NOSSO CARDÁPIO</Botao>
    </section>
  );
}
