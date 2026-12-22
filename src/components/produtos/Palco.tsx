"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionStyle } from "motion/react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { destaques } from "@/data/cardapio";

/** Cada burger traz o seu ambiente: fundo, tinta do nome e tamanho da foto. */
const cenas: Record<string, { fundo: string; texto: string; nome: string; largura: number; altura: number; botao: "tinta" | "coral" | "claro" }> = {
  "ed-salada": { fundo: "#e9e9ee", texto: "#161616", nome: "#d9643f", largura: 1140, altura: 796, botao: "tinta" },
  "ed-bacon": { fundo: "#d9643f", texto: "#161616", nome: "#161616", largura: 1003, altura: 725, botao: "tinta" },
  "ed-camarao": { fundo: "#161616", texto: "#ffffff", nome: "#d9643f", largura: 963, altura: 598, botao: "coral" },
};

const mola = { type: "spring", stiffness: 210, damping: 21 } as const;

export function Palco() {
  const pedido = useSearchParams().get("burger");
  const inicial = Math.max(0, destaques.findIndex((d) => d.id === pedido));
  const [indice, setIndice] = useState(inicial);
  const [sentido, setSentido] = useState(1);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const reduzido = useReducedMotion();

  useEffect(() => setIndice(inicial), [inicial]);

  const p = destaques[indice];
  const cena = cenas[p.id];

  const ir = (novo: number, focar = false) => {
    const n = (novo + destaques.length) % destaques.length;
    if (n === indice) return;
    setSentido(novo > indice ? 1 : -1);
    setIndice(n);
    window.history.replaceState(null, "", `?burger=${destaques[n].id}`);
    if (focar) abas.current[n]?.focus();
  };

  // Profundidade: o burger segue o ponteiro, o nome vai no sentido contrário.
  const px = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const bx = useTransform(px, (v) => v * 34);
  const by = useTransform(py, (v) => v * 20);
  const br = useTransform(px, (v) => v * 3);
  const nx = useTransform(px, (v) => v * -26);

  return (
    <section
      className="relative isolate flex min-h-svh flex-col overflow-clip"
      onPointerMove={(e) => {
        if (reduzido || e.pointerType !== "mouse") return;
        px.set(e.clientX / window.innerWidth - 0.5);
        py.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <h1 className="sr-only">Destaques: ED Salada, ED Bacon e ED Camarão</h1>

      {/* As outras fotos já chegam prontas para a troca. */}
      <div aria-hidden className="absolute size-0 overflow-hidden">
        {destaques.map((d) => (
          <Image key={d.id} src={`/images/destaques/${d.id}.webp`} alt="" width={cenas[d.id].largura} height={cenas[d.id].altura} quality={85} loading="eager" sizes="(min-width: 1024px) 43vw, 88vw" />
        ))}
      </div>

      {/* O fundo novo cresce a partir da chapa, por baixo do burger. */}
      <AnimatePresence initial={false}>
        <motion.div
          key={p.id} aria-hidden className="absolute inset-0 -z-20" style={{ background: cena.fundo }}
          initial={{ clipPath: "circle(0% at 50% 72%)", zIndex: -10 }} animate={{ clipPath: "circle(125% at 50% 72%)", zIndex: -10 }} exit={{ zIndex: -20, transition: { duration: 0.8 } }}
          transition={{ duration: 0.8, ease: [0.5, 0, 0.15, 1] }}
        >
          {p.id === "ed-camarao" && (
            <>
              <Image src="/images/destaques/ed-camarao-cozinha.webp" alt="" fill sizes="60vw" className="scale-110 object-cover opacity-45 blur-xl" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,transparent,#161616_80%)]" />
            </>
          )}
        </motion.div>
      </AnimatePresence>
      {/* Faixa escura para o cabeçalho ficar legível em qualquer fundo. */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-[5] h-18 bg-tinta lg:h-26" />

      <div id="painel-burger" role="tabpanel" aria-labelledby={`aba-${p.id}`} className="margem relative flex flex-1 flex-col pt-22 lg:pt-32" style={{ color: cena.texto }}>
        <div className="relative lg:flex-1">
          <AnimatePresence mode="popLayout" initial={false} custom={sentido}>
            <motion.div key={p.id} className="relative lg:absolute lg:inset-0" exit={{ opacity: 0, transition: { duration: 0.35 } }}>
              <motion.p style={{ x: nx, color: cena.nome, "--corpo": `${108 / p.nome.length}vw` } as MotionStyle} aria-hidden className="titulo flex justify-center whitespace-pre text-center text-[length:calc(var(--corpo)*0.94)] lg:text-[length:min(var(--corpo),24svh,17rem)]">
                {p.nome.toUpperCase().split("").map((l, i) => (
                  <motion.span key={i} className="inline-block origin-bottom" initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }} transition={{ scaleY: { type: "spring", stiffness: 320, damping: 13, delay: 0.18 + i * 0.025 }, opacity: { duration: 0.1, delay: 0.18 + i * 0.025 } }}>{l}</motion.span>
                ))}
              </motion.p>
              <motion.div style={{ x: bx, y: by, rotate: br }} className="relative z-10 mx-auto -mt-[4.5vw] w-[min(84vw,40svh)] sm:w-[min(70vw,56svh)] lg:absolute lg:inset-x-0 lg:bottom-[1svh] lg:mt-0 lg:w-[min(43vw,80svh)]">
                <motion.div
                  drag="x" dragSnapToOrigin dragConstraints={{ left: 0, right: 0 }} dragElastic={0.35}
                  onDragEnd={(_, i) => { if (Math.abs(i.offset.x) > 60) ir(indice + (i.offset.x < 0 ? 1 : -1)); }}
                  initial={{ x: `${sentido * 60}vw`, y: -60, rotate: sentido * 24, scale: 0.7 }} animate={{ x: 0, y: 0, rotate: 0, scale: 1 }} transition={mola}
                  className="cursor-grab touch-pan-y active:cursor-grabbing"
                >
                  <div className="motion-safe:animate-[flutuar_5s_ease-in-out_infinite]">
                    <Image src={`/images/destaques/${p.id}.webp`} alt={`${p.nome}: ${p.descricao}`} width={cena.largura} height={cena.altura} preload={indice === inicial} quality={85} draggable={false} sizes="(min-width: 1024px) 43vw, 88vw" className="h-auto w-full select-none drop-shadow-[0_34px_26px_rgb(0_0_0/0.35)]" />
                  </div>
                </motion.div>
                <div aria-hidden className="mx-auto -mt-1 h-5 w-[72%] rounded-[50%] bg-black/35 blur-md lg:h-7" />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 mt-4 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-5 pb-6 lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:grid-cols-[minmax(0,1fr)_40vw_minmax(0,1fr)] lg:items-end lg:pb-10 [&>*]:pointer-events-auto">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={p.id} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.25, ease: [0.2, 0.9, 0.25, 1] } }} exit={{ opacity: 0, transition: { duration: 0.12 } }}>
                {p.selo && <p className="mb-3 w-fit -rotate-2 rounded-md bg-cheddar px-3 py-1 font-bold text-tinta">{p.selo}</p>}
                <p className="max-w-[23rem] text-[1.06rem] leading-snug lg:text-xl">{p.descricao}</p>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-x-5 gap-y-4 lg:mt-6 lg:block">
                  <Preco valor={p.preco} className="text-[2.9rem] lg:text-[clamp(3.4rem,5vw,5.6rem)]" />
                  <BotaoPedir tom={cena.botao} tamanho="g" className="max-sm:w-full lg:mt-5" sobre={p.nome}>PEDIR {p.nome.toUpperCase()}</BotaoPedir>
                </div>
              </motion.div>
            </AnimatePresence>
            <motion.ul key={`i-${p.id}`} aria-label="Ingredientes" initial="fora" animate="dentro" transition={{ staggerChildren: 0.06, delayChildren: 0.35 }} className="font-semibold max-lg:columns-2 max-lg:gap-6 lg:col-start-3 lg:w-full lg:max-w-68 lg:justify-self-end lg:text-lg">
              {p.ingredientes.map((ing) => (
                <motion.li key={ing} variants={{ fora: { opacity: 0, x: 40 }, dentro: { opacity: 1, x: 0 } }} transition={{ duration: 0.45, ease: [0.2, 0.9, 0.25, 1] }} className="break-inside-avoid border-b-2 border-current/25 py-2 leading-snug">{ing}</motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>

      <div role="tablist" aria-label="Escolha o burger" className="sticky bottom-0 z-20 grid grid-cols-3 bg-tinta text-white">
        {destaques.map((d, i) => (
          <button
            key={d.id} ref={(el) => { abas.current[i] = el; }} id={`aba-${d.id}`} role="tab" type="button" aria-selected={i === indice} aria-controls="painel-burger" tabIndex={i === indice ? 0 : -1}
            onClick={() => ir(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") ir(indice + 1, true);
              if (e.key === "ArrowLeft") ir(indice - 1, true);
            }}
            className="group relative flex flex-col items-center gap-1 px-2 pb-4 pt-3 text-center lg:flex-row lg:justify-center lg:gap-5 lg:py-4"
          >
            {i === indice && <motion.span layoutId="aba" className="absolute inset-x-0 top-0 h-1.5 bg-coral" />}
            <Image src={d.imagem} alt="" width={800} height={545} sizes="110px" className={`h-11 w-auto transition duration-500 ease-prensa group-hover:-translate-y-1 lg:h-16 ${i === indice ? "scale-110" : "opacity-60 group-hover:opacity-100"}`} />
            <span className={`titulo text-[0.82rem] transition-opacity sm:text-lg lg:text-2xl ${i === indice ? "" : "opacity-70 group-hover:opacity-100"}`}>{d.nome}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
