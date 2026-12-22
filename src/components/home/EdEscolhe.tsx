"use client";

import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { Dices } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChefEd } from "@/components/mascote/ChefEd";
import { BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { burgers, smash } from "@/data/cardapio";
import { useReduzido } from "@/lib/useReduzido";

const todos = [...burgers, ...smash];
const falas = ["Esse aí é a sua cara!", "Pode confiar no pai.", "Hoje é dia desse!", "Eu ia nesse sem pensar.", "Bora pedir?"];

/** Quem está na dúvida pede ajuda: o Ed roda os burgers e bate a chapa em um. */
export function EdEscolhe() {
  const reduzido = useReduzido();
  const [i, setI] = useState(3);
  const [vez, setVez] = useState(0);
  const [girando, setGirando] = useState(false);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  const palco = useAnimationControls();
  const p = todos[i];

  useEffect(() => () => clearTimeout(espera.current), []);

  const sortear = () => {
    if (girando) return;
    const alvo = (i + 1 + Math.floor(Math.random() * (todos.length - 1))) % todos.length;
    const fim = () => {
      setI(alvo);
      setGirando(false);
      setVez((v) => v + 1);
      if (!reduzido) palco.start({ y: [-90, 0, 0, 0], scaleY: [1.15, 0.72, 1.08, 1], scaleX: [0.94, 1.14, 0.97, 1], transition: { duration: 0.62, times: [0, 0.32, 0.65, 1] } });
    };
    if (reduzido) return fim();
    setGirando(true);
    let passo = 0;
    const roda = () => {
      setI((n) => (n + 1) % todos.length);
      if (++passo > 15) return fim();
      espera.current = setTimeout(roda, 60 + passo * passo * 1.1);
    };
    roda();
  };

  const fala = girando ? "Hmmm… deixa eu ver…" : vez ? falas[(vez - 1) % falas.length] : "Tá na dúvida? Deixa comigo.";

  return (
    <section data-ed-sem aria-labelledby="ed-escolhe" className="embalagem relative overflow-clip bg-tinta text-white">
      <div aria-hidden className="absolute inset-0 bg-tinta/90" />
      <div className="margem relative mx-auto grid max-w-[100rem] items-end gap-x-6 pt-24 lg:grid-cols-[1fr_1.15fr] lg:pt-36">
        <div className="relative z-10 text-center lg:col-span-2">
          <div id="ed-escolhe"><TituloPrensado texto="Na dúvida, o Ed escolhe." className="text-[11vw] leading-[0.95]! lg:text-[6vw]" /></div>
        </div>

        <Surgir de="esquerda" className="relative mx-auto mt-8 w-[62%] max-w-xs self-end max-lg:order-3 lg:mt-14 lg:w-[72%] lg:max-w-md">
          <AnimatePresence mode="popLayout">
            <motion.p
              key={fala} aria-live="polite" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.1 } }} transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="absolute -right-[34%] top-[2%] z-10 w-40 origin-bottom-left rounded-2xl rounded-bl-sm border-[3px] border-tinta bg-white px-4 py-3 text-center text-lg font-bold leading-tight text-tinta lg:-right-[26%] lg:w-48 lg:text-xl"
            >
              {fala}
            </motion.p>
          </AnimatePresence>
          <ChefEd pose={girando ? "joia" : "aponta-dir"} humor={girando ? "desconfiado" : vez ? "feliz" : "normal"} falando={girando} titulo="Chef Ed escolhendo um burger" className="block w-full" />
        </Surgir>

        <div className="mt-8 self-center pb-4 lg:pb-20">
          <div className="relative mx-auto aspect-[800/545] w-full max-w-2xl">
            <div aria-hidden className="absolute inset-x-[2%] bottom-[-4%] h-[26%] rounded-[50%] bg-coral" />
            <div aria-hidden className={`absolute left-1/2 top-1/2 -z-0 size-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral/40 blur-3xl transition-opacity duration-300 ${girando ? "opacity-100" : "opacity-50"}`} />
            <motion.div animate={palco} className="absolute inset-0 origin-bottom">
              {todos.map((b, n) => (
                <Image key={b.id} src={b.imagem} alt={n === i && !girando ? b.nome : ""} fill sizes="(min-width: 1024px) 44vw, 90vw" quality={85} className={`object-contain ${n === i ? "" : "opacity-0"} ${girando ? "blur-[3px]" : ""}`} />
              ))}
            </motion.div>
          </div>
          <div className="relative mt-8 flex min-h-40 flex-col items-center gap-5 text-center lg:mt-10">
            <p className="flex flex-wrap items-baseline justify-center gap-x-5 gap-y-1">
              <span className={`titulo text-[8.6vw] lg:text-[3.2vw] ${girando ? "opacity-40" : ""}`}>{p.nome}</span>
              <Preco valor={p.preco} className={`text-[7vw] text-cheddar lg:text-[2.6vw] ${girando ? "opacity-0" : ""}`} />
            </p>
            <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <button type="button" onClick={sortear} aria-disabled={girando} className="prensa pao inline-flex min-h-15 items-center justify-center gap-2.5 bg-cheddar px-7 text-[1.05rem] font-bold text-tinta">
                <Dices aria-hidden className={`size-6 ${girando ? "animate-spin" : ""}`} /> {vez ? "ESCOLHE OUTRO, ED!" : "ESCOLHE, ED!"}
              </button>
              <BotaoPedir tamanho="g" sobre={p.nome}>PEDIR ESSE</BotaoPedir>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
