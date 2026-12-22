import Image from "next/image";
import { BotaoPedir, Botao } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { burgers } from "@/data/cardapio";

const p = burgers.find((b) => b.id === "ed-sertanejo")!;

/** O lado potiguar: carne de sol e queijo coalho sob o sol de xilogravura. */
export function Sertanejo() {
  return (
    <section id="sobre" className="relative overflow-clip bg-[#f49a22] text-tinta lg:min-h-svh">
      <div className="relative aspect-[4/5] w-full lg:absolute lg:inset-0 lg:aspect-auto">
        <Image src="/images/campanha/sertanejo-p.webp" alt={`${p.nome}: ${p.descricao}`} fill sizes="100vw" quality={85} className="object-cover object-top lg:hidden" />
        <Image src="/images/campanha/sertanejo-l.webp" alt={`${p.nome}: ${p.descricao}`} fill sizes="100vw" quality={85} className="object-cover object-[70%_60%] max-lg:hidden" />
      </div>
      <div className="margem relative z-10 -mt-[16vw] pb-16 lg:mt-0 lg:flex lg:min-h-svh lg:w-[52%] lg:flex-col lg:justify-center lg:pb-0">
        <TituloPrensado texto="Tem sotaque daqui." className="text-[14.5vw] leading-[0.92]! lg:text-[7.4vw]" />
        <Surgir>
          <div className="mt-6 flex flex-wrap items-end gap-x-7 gap-y-5">
            <Preco valor={p.preco} className="text-[3rem] lg:text-[4.4rem]" />
            <BotaoPedir tom="tinta" tamanho="g" sobre={p.nome}>PEDIR ED SERTANEJO</BotaoPedir>
          </div>
          <Botao href="/cardapio#burgers" tom="vazado" className="mt-4">VER TODOS OS BURGERS</Botao>
        </Surgir>
      </div>
    </section>
  );
}
