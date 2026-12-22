"use client";

import { motion, useInView } from "motion/react";
import { Heart, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChefEd } from "@/components/mascote/ChefEd";
import { Botao } from "@/components/ui/Botao";
import { IconeInstagram } from "@/components/ui/IconeInstagram";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { stories } from "@/data/instagram";
import { site } from "@/data/site";
import { useReduzido } from "@/lib/useReduzido";

type Coracao = { id: number; x: number; giro: number; tamanho: number };

/** O Ed mostra o celular: stories que passam sozinhos, avançam no toque e recebem coração. */
export function InstagramSecao() {
  const reduzido = useReduzido();
  const celular = useRef<HTMLDivElement>(null);
  const visivel = useInView(celular, { amount: 0.5 });
  const [n, setN] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [coracoes, setCoracoes] = useState<Coracao[]>([]);
  const conta = useRef(0);
  const rodando = visivel && !pausado && !reduzido;
  const s = stories[n];

  const ir = (d: number) => setN((v) => (v + d + stories.length) % stories.length);
  const curtir = () => {
    const novos = Array.from({ length: reduzido ? 1 : 7 }, () => ({ id: ++conta.current, x: Math.random() * 190 - 130, giro: Math.random() * 70 - 35, tamanho: 26 + Math.random() * 34 }));
    setCoracoes((c) => [...c, ...novos]);
    setTimeout(() => setCoracoes((c) => c.filter((k) => !novos.includes(k))), 1500);
  };

  return (
    <section aria-labelledby="instagram" className="relative overflow-clip bg-coral text-tinta">
      <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[150vw] -translate-x-1/2 -translate-y-1/2 opacity-25 lg:left-[70%] lg:w-[80vw]"><div className="size-full animate-[girar_90s_linear_infinite] bg-brasa [mask:url(/marca/sol.svg)_center/contain_no-repeat]" /></div>

      <div className="margem relative mx-auto grid max-w-[100rem] gap-x-8 pt-16 lg:grid-cols-[1fr_1.1fr] lg:pt-20">
        <div className="text-center lg:self-center lg:pb-20 lg:text-left">
          <div id="instagram"><TituloPrensado texto="O Ed tá no Insta." className="mx-auto max-w-[6em] text-[14vw] leading-[0.92]! text-white lg:mx-0 lg:text-[6.6vw] [filter:drop-shadow(0_0.05em_0_#161616)]" /></div>
          <Botao href={site.instagram.url} tom="tinta" tamanho="g" className="mt-7 max-sm:w-full lg:mt-10 lg:min-h-18 lg:px-9 lg:text-xl" sobre="no Instagram"><IconeInstagram className="size-7" /> SEGUIR {site.instagram.usuario}</Botao>
        </div>

        <div className="relative mx-auto mt-10 h-[112vw] max-h-[33rem] w-full max-w-md lg:mt-0 lg:h-[32rem] xl:h-[42rem] lg:max-h-none lg:max-w-[44rem]">
          <Surgir de="esquerda" className="absolute -left-[9%] bottom-0 w-[64%] lg:-left-[4%] xl:left-0 xl:w-[62%]">
            <ChefEd pose="joia" humor={coracoes.length ? "feliz" : "normal"} titulo="Chef Ed fazendo joinha ao lado do celular" className="block w-full" />
          </Surgir>

          <motion.div
            ref={celular} initial={reduzido ? false : { y: 120, rotate: 16, opacity: 0 }} whileInView={{ y: 0, rotate: 5, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: "spring", stiffness: 110, damping: 13 }}
            role="group" aria-label="Fotos em formato de stories" className="absolute right-[3%] top-0 z-10 aspect-[9/17.5] h-[80%] lg:top-[2%] lg:h-[86%]"
          >
            <div className="[container-type:inline-size] absolute inset-0 overflow-hidden rounded-[2.2rem] border-[0.5rem] border-tinta bg-tinta shadow-[0_26px_50px_rgb(50_12_4/0.5)] lg:rounded-[3rem] lg:border-[0.7rem]">
              {stories.map((f, k) => (
                <motion.div key={f.src} aria-hidden={k !== n} className="absolute inset-0" initial={false} animate={{ opacity: k === n ? 1 : 0, scale: k === n ? 1 : 1.12 }} transition={{ duration: 0.45 }}>
                  <Image src={f.src} alt={k === n ? f.alt : ""} fill sizes="(min-width: 1024px) 24rem, 60vw" quality={85} className="object-cover" />
                </motion.div>
              ))}
              <div className="absolute inset-0 bg-[linear-gradient(#0009,transparent_24%,transparent_58%,#000a)]" />

              <div aria-hidden className="absolute inset-x-3 top-3 flex gap-1">
                {stories.map((_, k) => (
                  <span key={k} className="h-1 flex-1 overflow-hidden rounded-full bg-white/40">
                    {k < n || (k === n && reduzido) ? <span className="block size-full bg-white" /> : k === n && (
                      <span key={n} className="block size-full origin-left bg-white" style={{ animation: "story 4.2s linear both", animationPlayState: rodando ? "running" : "paused" }} onAnimationEnd={() => ir(1)} />
                    )}
                  </span>
                ))}
              </div>

              <button type="button" onClick={() => ir(-1)} aria-label="Foto anterior" className="absolute inset-y-0 left-0 w-2/5" />
              <button type="button" onClick={() => ir(1)} aria-label="Próxima foto" className="absolute inset-y-0 right-0 w-3/5" />

              <div className="pointer-events-none absolute inset-x-3 top-6 flex items-center gap-2 text-white">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[conic-gradient(from_200deg,#f6b02c,#e1306c,#833ab4,#f6b02c)] p-[2.5px] lg:size-11">
                  <span className="grid size-full place-items-center overflow-hidden rounded-full bg-coral">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/marca/mascote.svg" alt="" className="h-[84%] w-auto" />
                  </span>
                </span>
                <span className="min-w-0 text-[clamp(0.7rem,6.6cqw,1.15rem)] font-bold">{site.instagram.usuario.slice(1)}</span>
                {!reduzido && <button type="button" onClick={() => setPausado((v) => !v)} aria-label={pausado ? "Continuar" : "Pausar"} className="pointer-events-auto -mr-3 ml-auto grid size-11 shrink-0 place-items-center">{pausado ? <Play className="size-5 fill-current" /> : <Pause className="size-5 fill-current" />}</button>}
              </div>

              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white lg:inset-x-6 lg:bottom-6">
                <p className="titulo min-w-0 text-[8.8cqw] leading-[1.02]!">{s.texto}</p>
                <motion.button type="button" onClick={curtir} whileTap={{ scale: 0.7 }} aria-label="Mandar coração" className="pointer-events-auto grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#e1306c] lg:size-14"><Heart className="size-6 fill-current lg:size-7" /></motion.button>
              </div>
            </div>

            <div aria-hidden className="pointer-events-none absolute bottom-10 right-8">
              {coracoes.map((c) => (
                <motion.span key={c.id} className="absolute bottom-0 right-0 text-white" initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }} animate={{ x: c.x, y: -230 - c.tamanho * 3, scale: 1, rotate: c.giro, opacity: 0 }} transition={{ duration: 1.35, ease: [0.2, 0.7, 0.3, 1], opacity: { duration: 0.5, delay: 0.85 } }}>
                  <Heart className="fill-current stroke-tinta" strokeWidth={1.6} style={{ width: c.tamanho, height: c.tamanho }} />
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
