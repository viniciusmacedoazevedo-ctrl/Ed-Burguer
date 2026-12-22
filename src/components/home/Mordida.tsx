import Image from "next/image";
import { BotaoPedir } from "@/components/ui/Botao";
import { TituloPrensado } from "@/components/ui/TituloPrensado";

/** O burger de perto, em tela cheia, com uma frase só. */
export function Mordida() {
  return (
    <section id="sobre" className="grao relative flex min-h-[86svh] flex-col justify-end overflow-clip bg-tinta text-white lg:min-h-svh">
      <Image src="/images/campanha/mordida-l.webp" alt="ED Bacon visto de perto" fill sizes="100vw" quality={85} className="object-cover portrait:hidden" />
      <Image src="/images/campanha/mordida-p.webp" alt="ED Bacon visto de perto" fill sizes="100vw" quality={85} className="object-cover landscape:hidden" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-tinta via-tinta/65 to-transparent" />
      <div className="margem relative z-10 flex flex-col items-center gap-6 pb-12 text-center lg:pb-14">
        <TituloPrensado texto="Uma mordida e você entende." className="max-w-[9.5em] text-[10.6vw] leading-[0.95]! lg:text-[6.6vw]" />
        <BotaoPedir tamanho="g" />
      </div>
    </section>
  );
}
