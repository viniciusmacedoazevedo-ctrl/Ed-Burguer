import Image from "next/image";
import { ChefEd } from "@/components/mascote/ChefEd";
import { Botao } from "@/components/ui/Botao";
import { IconeInstagram } from "@/components/ui/IconeInstagram";
import { Surgir } from "@/components/ui/Surgir";
import { fotosInstagram } from "@/data/instagram";
import { site } from "@/data/site";

/**
 * Convite para o perfil. Quando houver fotos em data/instagram.ts,
 * elas entram no lugar do Ed.
 */
export function InstagramSecao() {
  const fotos = fotosInstagram.slice(0, 4);
  return (
    <section aria-labelledby="instagram" className="relative overflow-clip bg-coral text-tinta">
      <div className="margem relative mx-auto grid max-w-[100rem] items-end gap-x-10 pt-16 lg:grid-cols-[1.5fr_1fr] lg:pt-20">
        <div className="pb-10 lg:self-center lg:pb-20">
          <h2 id="instagram" className="titulo text-[clamp(1.6rem,6.4vw,2.6rem)] lg:text-[3.2vw]">Siga o sabor.</h2>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="titulo mt-3 block w-max origin-left text-[10.6vw] leading-none! tracking-[-0.045em]! text-white transition-transform duration-500 ease-prensa [text-shadow:0_0.05em_0_#161616] hover:scale-x-[1.02] hover:scale-y-[0.92] lg:text-[6.7vw]">
            {site.instagram.usuario}<span className="sr-only"> no Instagram (abre em nova aba)</span>
          </a>
          <Botao href={site.instagram.url} tom="tinta" tamanho="g" className="mt-7 max-sm:w-full"><IconeInstagram className="size-6" /> VISITAR O PERFIL</Botao>
        </div>
        {fotos.length ? (
          <div className="grid grid-cols-2 gap-3 pb-14 lg:pb-20">
            {fotos.map((f) => <Image key={f.src} src={f.src} alt={f.alt} width={600} height={600} sizes="(min-width: 1024px) 18vw, 45vw" className="aspect-square w-full rounded-lg object-cover" />)}
          </div>
        ) : (
          <Surgir de="baixo" className="relative mx-auto w-[62%] max-w-sm lg:w-[86%] lg:max-w-md">
            <ChefEd pose="aponta-esq" humor="feliz" titulo="Chef Ed apontando para o Instagram" className="block w-full" />
          </Surgir>
        )}
      </div>
    </section>
  );
}
