"use client";

import { animate, motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MascoteViva } from "@/components/mascote/Rosto";
import type { Humor } from "@/components/mascote/Rosto";
import { AnelTexto } from "@/components/ui/AnelTexto";
import { Botao, BotaoPedir } from "@/components/ui/Botao";
import { Derretido } from "@/components/ui/Derretido";
import { horario, site } from "@/data/site";
import { useReduzido } from "@/lib/useReduzido";

const nome = "ED BURGER".split("");
/** Quanto cada letra cede quando a mascote pousa em cima (0 = nada, 1 = tudo). */
const cede = [0, 0.2, 0, 0.8, 1, 1, 0.8, 0.2, 0];

/**
 * A logo no centro de tudo: mascote no meio do anel, nome de parede a
 * parede, slogan de um lado e burger do outro. Medidas em --u.
 */
export function Hero() {
  const reduzido = useReduzido();
  const queda = useMotionValue(0);
  const prensada = useMotionValue(0);
  const [humor, setHumor] = useState<Humor>("desconfiado");

  useEffect(() => {
    if (reduzido) {
      queda.set(1);
      prensada.set(1);
      setHumor("normal");
      return;
    }
    const a = animate(queda, 1, { duration: 0.45, delay: 0.5, ease: [0.55, 0, 0.9, 0.5] });
    const b = animate(prensada, 1, { type: "spring", stiffness: 300, damping: 9, delay: 0.93 });
    const t1 = setTimeout(() => setHumor("surpreso"), 900);
    const t2 = setTimeout(() => setHumor("normal"), 2300);
    return () => { a.stop(); b.stop(); clearTimeout(t1); clearTimeout(t2); };
  }, [queda, prensada, reduzido]);

  const y = useTransform(queda, (q) => `${(q - 1) * 170}%`);

  const clique = () => {
    setHumor("pisca");
    setTimeout(() => setHumor("feliz"), 700);
    setTimeout(() => setHumor("normal"), 2000);
  };

  const entra = (atraso: number, x = 0) => ({ initial: { opacity: 0, x, y: x ? 0 : 24 }, animate: { opacity: 1, x: 0, y: 0 }, transition: { duration: 0.6, delay: reduzido ? 0 : atraso, ease: [0.2, 0.9, 0.25, 1] as const } });

  return (
    <section className="hero relative isolate z-10 flex min-h-svh flex-col justify-center overflow-x-clip bg-coral text-tinta">
      <h1 className="sr-only">Ed Burger, hamburgueria artesanal em Natal/RN</h1>
      <div aria-hidden className="absolute inset-0 -z-10 overflow-clip">
        <div className="absolute left-1/2 top-[40%] aspect-square w-[max(130vw,130svh)] -translate-x-1/2 -translate-y-1/2 opacity-25"><div className="size-full animate-[girar_90s_linear_infinite] bg-brasa [mask:url(/marca/sol.svg)_center/contain_no-repeat]" /></div>
      </div>

      <div className="relative mx-auto w-[calc(var(--u)*100)] pb-8 pt-20 lg:pb-[calc(var(--u)*2)] lg:pt-[calc(var(--u)*4.4)]">
        <div className="relative mx-auto w-[calc(var(--u)*72)] lg:w-[calc(var(--u)*38)]">
          <AnelTexto texto="FEITO NA CHAPA ✦ MARCADO NA MEMÓRIA ✦ " tamanho={23} className="absolute left-1/2 top-[46%] w-[136%] -translate-x-1/2 -translate-y-1/2 animate-[girar_40s_linear_infinite] text-white max-lg:w-[132%]" />
          <motion.div style={{ y }}>
            <motion.button
              type="button" onClick={clique} aria-label="Cumprimentar o Ed" whileHover={{ rotate: -4, scale: 1.03 }} whileTap={{ scale: 0.9, rotate: 10 }} transition={{ type: "spring", stiffness: 170, damping: 12 }}
              className="block w-full drop-shadow-[0_1.2rem_1.4rem_rgb(60_16_6/0.35)]"
            >
              <MascoteViva humor={humor} className="h-auto w-full" />
            </motion.button>
          </motion.div>
        </div>

        <p aria-hidden className="titulo relative z-10 -mt-[calc(var(--u)*5)] flex justify-center whitespace-pre text-[calc(var(--u)*13.3)] leading-[0.8]! tracking-[-0.03em]! text-white lg:-mt-[calc(var(--u)*5.2)] [filter:drop-shadow(0_0.05em_0_#161616)]">
          {nome.map((l, i) => <Letra key={i} letra={l} cede={cede[i]} peso={prensada} i={i} />)}
        </p>

        {/* Slogan e pedido */}
        <motion.div {...entra(0.9, -40)} className="relative z-20 mt-[calc(var(--u)*49)] text-center lg:absolute lg:left-[2.5%] lg:top-[calc(var(--u)*11)] lg:mt-0 lg:text-left">
          <p className="titulo text-[calc(var(--u)*7.2)] leading-[1.02]! lg:text-[calc(var(--u)*3.15)]">
            Feito <br className="max-lg:hidden" />na chapa.<br />
            <span className="vazado">Marcado <br className="max-lg:hidden" />na memória.</span>
          </p>
          <div className="mt-6 flex flex-col gap-3 px-5 sm:mx-auto sm:max-w-sm lg:mx-0 lg:mt-[calc(var(--u)*2)] lg:w-max lg:px-0">
            <BotaoPedir tom="tinta" tamanho="g" />
            <Botao href="#cardapio" tom="vazado" tamanho="g">VER O CARDÁPIO</Botao>
          </div>
        </motion.div>

        {/* Burger e selo giratório */}
        <motion.div
          initial={reduzido ? false : { x: "60%", rotate: 24, opacity: 0 }} animate={{ x: 0, rotate: 5, opacity: 1 }} transition={{ type: "spring", stiffness: 110, damping: 13, delay: 0.75 }}
          className="absolute left-1/2 top-[calc(5rem+var(--u)*86)] z-10 -ml-[calc(var(--u)*36)] w-[calc(var(--u)*72)] lg:left-auto lg:right-0 lg:top-[calc(var(--u)*13)] lg:ml-0 lg:w-[calc(var(--u)*35)]"
        >
          <Image
            src="/images/destaques/ed-salada.webp" alt="ED Salada: pão brioche, molho, cebola roxa, alface, tomate, queijo cheddar e blend de 150g"
            width={1140} height={796} preload quality={85} sizes="(min-width: 1024px) 36vw, 74vw" className="h-auto w-full animate-[flutuar_5s_ease-in-out_infinite] drop-shadow-[0_1.1rem_1rem_rgb(50_12_4/0.45)]"
          />
        </motion.div>
        <motion.a
          {...entra(1.2)} href={site.pedidos} target="_blank" rel="noopener noreferrer"
          className="group absolute right-[4%] top-[calc(var(--u)*34)] z-20 hidden aspect-square w-[calc(var(--u)*10)] place-items-center rounded-full border-4 border-tinta bg-cheddar lg:grid"
        >
          <span className="sr-only">PEÇA AGORA (abre em nova aba)</span>
          <AnelTexto texto="PEÇA AGORA ✦ PEÇA AGORA ✦ " tamanho={48} raio={138} className="absolute inset-0 animate-[girar_14s_linear_infinite]" />
          <ArrowUpRight aria-hidden className="size-[34%] transition-transform duration-300 group-hover:scale-125" strokeWidth={3} />
        </motion.a>

        <motion.div {...entra(1.1)} className="mt-6 flex flex-wrap justify-center gap-x-9 gap-y-2 font-bold lg:mt-[calc(var(--u)*2.6)] lg:text-lg">
          {horario && <span className="flex items-center gap-2"><Clock aria-hidden className="size-5" /> {horario.texto}</span>}
          <a href="#localizacao" className="flex items-center gap-2"><MapPin aria-hidden className="size-5" /> <span className="risco">{site.endereco.rua}, {site.endereco.bairro}</span></a>
        </motion.div>
      </div>
      <Derretido cor="#d9643f" />
    </section>
  );
}

function Letra({ letra, cede: c, peso, i }: { letra: string; cede: number; peso: MotionValue<number>; i: number }) {
  const scaleY = useTransform(peso, (p) => 1 - 0.16 * c * p);
  return (
    <motion.span className="inline-block origin-bottom" initial={{ y: "70%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 17, delay: 0.05 + i * 0.04 }}>
      <motion.span style={{ scaleY }} className="inline-block origin-bottom">{letra}</motion.span>
    </motion.span>
  );
}
