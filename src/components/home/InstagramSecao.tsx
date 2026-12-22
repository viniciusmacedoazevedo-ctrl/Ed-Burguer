"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Botao } from "@/components/ui/Botao";
import { IconeInstagram } from "@/components/ui/IconeInstagram";
import { fotosInstagram } from "@/data/instagram";
import { site } from "@/data/site";
import { useReduzido } from "@/lib/useReduzido";

/** Onde cada foto do leque para, em relação à do meio. */
const leque = [{ x: "-58%", y: "7%", rotate: -11 }, { x: "0%", y: "0%", rotate: 2 }, { x: "58%", y: "9%", rotate: 12 }];

/** Convite para o perfil: o @ e um leque de fotos, nada mais. */
export function InstagramSecao() {
  const reduzido = useReduzido();
  return (
    <section aria-labelledby="instagram" className="relative overflow-clip bg-coral text-tinta">
      <div className="margem relative mx-auto grid max-w-[100rem] items-center gap-x-10 gap-y-12 pb-20 pt-16 lg:grid-cols-[1.25fr_1fr] lg:py-28">
        <div>
          <h2 id="instagram" className="titulo text-[clamp(1.6rem,6.4vw,2.6rem)] lg:text-[3.2vw]">Siga o sabor.</h2>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="titulo mt-3 block w-max origin-left text-[10.6vw] leading-none! tracking-[-0.045em]! text-white transition-transform duration-500 ease-prensa [text-shadow:0_0.05em_0_#161616] hover:scale-x-[1.02] hover:scale-y-[0.92] lg:text-[5.7vw]">
            {site.instagram.usuario}<span className="sr-only"> no Instagram (abre em nova aba)</span>
          </a>
          <Botao href={site.instagram.url} tom="tinta" tamanho="g" className="mt-7 max-sm:w-full"><IconeInstagram className="size-6" /> VISITAR O PERFIL</Botao>
        </div>

        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Fotos: abrir ${site.instagram.usuario} no Instagram (abre em nova aba)`} className="group relative mx-auto block aspect-[1.5] w-full max-w-lg lg:max-w-none">
          {fotosInstagram.slice(0, 3).map((f, i) => (
            <motion.span
              key={f.src} initial={reduzido ? false : { x: "0%", y: "20%", rotate: 0, opacity: 0 }} whileInView={{ ...leque[i], opacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ type: "spring", stiffness: 120, damping: 14, delay: i * 0.08 }}
              className={`absolute left-[27%] top-0 w-[46%] ${i === 1 ? "z-10" : ""}`}
            >
              <span className="block rounded-lg bg-white p-[4%] pb-[13%] shadow-[0_14px_30px_rgb(22_22_22/0.3)] transition-transform duration-500 ease-prensa group-hover:-translate-y-3">
                <Image src={f.src} alt={f.alt} width={900} height={900} sizes="(min-width: 1024px) 20vw, 44vw" className="aspect-[4/5] w-full rounded-sm object-cover" />
              </span>
            </motion.span>
          ))}
        </a>
      </div>
    </section>
  );
}
