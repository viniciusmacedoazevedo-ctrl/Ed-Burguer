"use client";

import { AnimatePresence, motion, useAnimationControls, useInView, type Transition } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { BotaoPedir } from "@/components/ui/Botao";
import { Preco } from "@/components/ui/Preco";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { destaques } from "@/data/cardapio";
import cenario from "@/data/cenas.json";
import { avisarBurger, ouvirBurger } from "@/lib/ed";
import { Particulas } from "./Particulas";
import { useReduzido } from "@/lib/useReduzido";

type Caixa = { x: number; y: number; w: number; h: number };
type Cena = {
  arquivo: "salada" | "bacon" | "camarao";
  chao: string;
  claro: boolean;
  nome: string;
  frase: string;
  botao: "tinta" | "coral" | "claro";
  /** Nome do recorte em images/destaques, quando não é o id. */
  foto?: string;
  medida: [number, number];
  /** Onde cada ingrediente está na foto, em fração da largura e da altura. */
  pontos: [number, number][];
};

const cenas: Record<string, Cena> = {
  "ed-salada": {
    arquivo: "salada", chao: "#c6cf9d", claro: true, nome: "#ffffff", frase: "Crocante a cada mordida.", botao: "tinta", medida: [1140, 796],
    pontos: [[0.5, 0.12], [0.62, 0.7], [0.46, 0.6], [0.36, 0.47], [0.68, 0.545], [0.68, 0.36], [0.36, 0.3]],
  },
  "ed-bacon": {
    arquivo: "bacon", chao: "#1c0905", claro: false, nome: "#ffb27a", frase: "Direto do fogo.", botao: "coral", medida: [1003, 725],
    pontos: [[0.5, 0.14], [0.5, 0.69], [0.47, 0.53], [0.46, 0.46], [0.8, 0.49], [0.68, 0.36]],
  },
  "ed-camarao": {
    arquivo: "camarao", foto: "ed-camarao-aberto", chao: "#0b1a19", claro: false, nome: "#f3dcae", frase: "O mar subiu na chapa.", botao: "claro", medida: [1170, 615],
    pontos: [[0.535, 0.844], [0.543, 0.611], [0.14, 0.514], [0.576, 0.378], [0.412, 0.271], [0.547, 0.446], [0.296, 0.261]],
  },
};

/** Cada burger chega do seu jeito: o Salada quica, o Bacon bate, o Camarão desliza. */
const chegada: Record<string, Transition> = {
  "ed-salada": { type: "spring", stiffness: 150, damping: 12 },
  "ed-bacon": { duration: 0.5, ease: [0.7, -0.25, 0.9, 0.6] },
  "ed-camarao": { duration: 1.25, ease: [0.16, 1, 0.3, 1] },
};

/** E o cenário também entra do seu jeito. */
const troca: Record<string, { de: { clipPath?: string; opacity?: number; scale?: number }; para: { clipPath?: string; opacity?: number; scale?: number }; t: Transition }> = {
  "ed-salada": { de: { clipPath: "circle(0% at 10% 0%)" }, para: { clipPath: "circle(150% at 10% 0%)" }, t: { duration: 0.95, ease: [0.5, 0, 0.2, 1] } },
  "ed-bacon": { de: { clipPath: "circle(0% at 50% 78%)" }, para: { clipPath: "circle(120% at 50% 78%)" }, t: { duration: 0.55, delay: 0.38, ease: [0.2, 0.8, 0.3, 1] } },
  "ed-camarao": { de: { opacity: 0, scale: 1.12 }, para: { opacity: 1, scale: 1 }, t: { duration: 1.2, ease: [0.3, 0, 0.2, 1] } },
};

const suave = [0.2, 0.9, 0.25, 1] as const;

export function Trio() {
  const secao = useRef<HTMLElement>(null);
  const focos = useRef<Record<string, HTMLDivElement | null>>({});
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const itens = useRef<(HTMLLIElement | null)[]>([]);
  const arrasto = useRef<number | null>(null);
  const [indice, setIndice] = useState(0);
  const [retrato, setRetrato] = useState(false);
  const [ingrediente, setIngrediente] = useState(0);
  const [preso, setPreso] = useState(false);
  const [linha, setLinha] = useState<string | null>(null);
  const tremor = useAnimationControls();
  const reduzido = useReduzido();
  const visivel = useInView(secao, { amount: 0.35 });

  const p = destaques[indice];
  const cena = cenas[p.id];
  const formato = retrato ? "p" : "l";

  useEffect(() => {
    const m = window.matchMedia("(max-width: 1023px)");
    const ler = () => setRetrato(m.matches);
    ler();
    m.addEventListener("change", ler);
    return () => m.removeEventListener("change", ler);
  }, []);

  const mostrar = useCallback((n: number, origem: "palco" | "conversa" = "palco") => {
    setIndice((antes) => {
      if (antes !== n) setIngrediente(0);
      return n;
    });
    setLinha(null);
    if (origem === "palco") avisarBurger({ burger: destaques[n].id, origem });
  }, []);

  const ir = (n: number, focar = false) => {
    const alvo = (n + destaques.length) % destaques.length;
    if (alvo === indice) return;
    mostrar(alvo);
    if (focar) abas.current[alvo]?.focus({ preventScroll: true });
  };

  // Links antigos (?burger=) e pedidos vindos da conversa com o Ed.
  useEffect(() => {
    const n = destaques.findIndex((d) => d.id === new URLSearchParams(window.location.search).get("burger"));
    if (n > 0) mostrar(n, "conversa");
    return ouvirBurger((r) => {
      const alvo = destaques.findIndex((d) => d.id === r.burger);
      if (r.origem === "conversa" && alvo >= 0) mostrar(alvo, "conversa");
    });
  }, [mostrar]);

  // O Bacon bate na chapa e o palco sente.
  const primeira = useRef(true);
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    if (reduzido || p.id !== "ed-bacon") return;
    const t = setTimeout(() => tremor.start({ x: [0, -14, 11, -7, 4, 0], y: [0, 10, -6, 3, 0, 0], transition: { duration: 0.42 } }), 470);
    return () => clearTimeout(t);
  }, [p.id, reduzido, tremor]);

  // Um ingrediente por vez, sozinho, até alguém apontar.
  useEffect(() => {
    if (!visivel || preso || reduzido) return;
    const t = setInterval(() => setIngrediente((i) => (i + 1) % p.ingredientes.length), 1900);
    return () => clearInterval(t);
  }, [visivel, preso, reduzido, p]);

  // Linha do nome do ingrediente até o lugar dele na foto (só no desktop).
  useLayoutEffect(() => {
    if (retrato) { setLinha(null); return; }
    const tracar = () => {
      const s = secao.current?.getBoundingClientRect();
      const li = itens.current[ingrediente]?.getBoundingClientRect();
      const b = focos.current[p.id]?.getBoundingClientRect();
      const pt = cena.pontos[ingrediente];
      if (!s || !li || !b || !pt) return;
      const x1 = li.left - s.left - 10, y1 = li.top - s.top + li.height / 2;
      const x2 = b.left - s.left + b.width * pt[0], y2 = b.top - s.top + b.height * pt[1];
      const cotovelo = Math.max(b.right - s.left + 14, x2 + 30);
      setLinha(`M${x1} ${y1}H${Math.min(cotovelo, x1 - 10)}L${x2} ${y2}`);
    };
    const t = setTimeout(tracar, linha === null ? 1350 : 0);
    window.addEventListener("resize", tracar);
    return () => { clearTimeout(t); window.removeEventListener("resize", tracar); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ingrediente, p.id, retrato, cena]);

  const lugar = (i: number) => {
    const c = (cenario as Record<string, Caixa>)[`${cenas[destaques[i].id].arquivo}-${formato}`];
    const volta = (i - indice + 3) % 3; // 0 centro, 1 direita, 2 esquerda
    if (!volta) return { c, x: "0%", y: "0%", scale: 1, rotate: 0 };
    const alvo = retrato ? { x: volta === 1 ? 0.88 : 0.12, y: 0.235, s: 0.27 } : { x: volta === 1 ? 0.83 : 0.17, y: 0.345, s: 0.31 };
    return {
      c, scale: alvo.s, rotate: volta === 1 ? 5 : -5,
      x: `${((alvo.x - c.x - c.w / 2) / c.w) * 100}%`,
      y: `${((alvo.y - c.y - c.h / 2) / c.h) * 100}%`,
    };
  };

  return (
    <>
      <div id="favoritos" className="margem scroll-mt-0 bg-cheddar pb-12 pt-28 text-tinta lg:pb-16 lg:pt-44">
        <TituloPrensado texto="Seu próximo favorito está aqui." className="text-center text-[clamp(2.1rem,9vw,3.4rem)] lg:text-[clamp(3rem,5.2vw,6rem)]" />
      </div>
      <section
        ref={secao} id="painel-palco" data-ed="favoritos" aria-label="Os três favoritos: ED Salada, ED Bacon e ED Camarão"
        className="relative isolate flex flex-col overflow-clip transition-colors duration-700 lg:h-[63vw] xl:h-[clamp(43rem,100svh,68vw)]"
        style={{ backgroundColor: cena.chao, color: cena.claro ? "#161616" : "#ffffff" }}
        onPointerDown={(e) => { arrasto.current = e.pointerType === "mouse" ? null : e.clientX; }}
        onPointerUp={(e) => {
          const de = arrasto.current;
          arrasto.current = null;
          if (de !== null && Math.abs(e.clientX - de) > 55) ir(indice + (e.clientX < de ? 1 : -1));
        }}
      >
        <motion.div animate={tremor} className="[container-type:size] absolute inset-x-0 top-0 -z-10 h-[177.8vw] touch-pan-y lg:h-full">
          <div className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 max-lg:aspect-[9/16] lg:h-[max(100cqh,56.25cqw)] lg:w-[max(100cqw,177.78cqh)]">
            <AnimatePresence initial={false}>
              <motion.div key={p.id} aria-hidden className="absolute inset-0" initial={reduzido ? { opacity: 0 } : troca[p.id].de} animate={reduzido ? { opacity: 1 } : troca[p.id].para} exit={{ opacity: 0.999 }} transition={troca[p.id].t}>
                <Image src={`/images/campanha/${cena.arquivo}-l.webp`} alt="" fill sizes="(min-width: 1024px) max(100vw, 178vh), 1px" quality={85} className="object-cover max-lg:hidden" />
                <Image src={`/images/campanha/${cena.arquivo}-p.webp`} alt="" fill sizes="(min-width: 1024px) 1px, 100vw" quality={85} className="object-cover lg:hidden" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 lg:hidden" style={{ background: `linear-gradient(to top, ${cena.chao}, transparent)` }} />
                {!cena.claro && <div className="absolute inset-0 max-lg:hidden bg-[linear-gradient(to_right,#0009,transparent_34%,transparent_66%,#0009)]" />}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={p.id} aria-hidden exit={{ opacity: 0, y: -40, transition: { duration: 0.2 } }}
                className="titulo absolute inset-x-0 top-[11.5%] z-0 flex justify-center whitespace-pre leading-[0.8]! lg:top-[max(13%,calc(50%_-_50cqh_+_5.8rem))]"
                style={{ color: cena.nome, fontSize: retrato ? `${104 / p.nome.length}cqw` : `min(${103 / p.nome.length}cqw, 24cqh)` }}
              >
                {p.nome.toUpperCase().split("").map((l, i) => (
                  <motion.span key={i} className="inline-block origin-bottom" initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }} transition={{ scaleY: { type: "spring", stiffness: 320, damping: 13, delay: 0.35 + i * 0.03 }, opacity: { duration: 0.1, delay: 0.35 + i * 0.03 } }}>{l}</motion.span>
                ))}
              </motion.p>
            </AnimatePresence>

            {destaques.map((d, i) => {
              const { c, ...pos } = lugar(i);
              const ativo = i === indice;
              const [w, h] = cenas[d.id].medida;
              return (
                <motion.div
                  key={d.id} ref={(el) => { focos.current[d.id] = el; }}
                  initial={false}
                  animate={{ ...pos, filter: ativo ? "blur(0px) brightness(1)" : "blur(2px) brightness(0.72)" }}
                  transition={reduzido ? { duration: 0 } : { ...(ativo ? chegada[d.id] : { duration: 0.8, ease: suave }), filter: { duration: 0.5 } }}
                  whileHover={ativo ? undefined : { scale: pos.scale * 1.12, filter: "blur(0px) brightness(1)" }}
                  onClick={ativo ? undefined : () => ir(i)}
                  className={`absolute will-change-transform ${ativo ? "z-20" : "z-10 cursor-pointer"}`}
                  style={{ left: `${c.x * 100}%`, top: `${c.y * 100}%`, width: `${c.w * 100}%` }}
                >
                  <Image
                    src={`/images/destaques/${cenas[d.id].foto ?? d.id}.webp`} alt={ativo ? `${d.nome}: ${d.descricao}` : ""} width={w} height={h} quality={85} loading="eager" draggable={false}
                    sizes="(min-width: 1024px) 45vw, 82vw" className="h-auto w-full select-none"
                  />
                  {ativo && retrato && !reduzido && (
                    <span className="absolute z-10 -ml-3 -mt-3 size-6 transition-all duration-500 ease-prensa" style={{ left: `${cena.pontos[ingrediente][0] * 100}%`, top: `${cena.pontos[ingrediente][1] * 100}%` }}><Mira /></span>
                  )}
                </motion.div>
              );
            })}
            {!reduzido && <Particulas cena={cena.arquivo} ativo={visivel} />}
          </div>
        </motion.div>

        {linha && (
          <svg aria-hidden className="pointer-events-none absolute inset-0 z-20 size-full max-lg:hidden">
            <motion.path key={linha} d={linha} fill="none" stroke="#fff" strokeWidth="2" className="drop-shadow-[0_0_3px_#000a]" initial={{ pathLength: reduzido ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.55, ease: suave }} />
            <Ponta key={`${linha}p`} linha={linha} />
          </svg>
        )}

        {/* Escolha do burger */}
        <div role="tablist" aria-label="Escolha o burger" className="order-1 mt-[96vw] grid grid-cols-3 lg:order-2 lg:mt-0 lg:bg-tinta lg:pr-36 lg:text-white">
          {destaques.map((d, i) => (
            <button
              key={d.id} ref={(el) => { abas.current[i] = el; }} id={`aba-${d.id}`} role="tab" type="button" aria-selected={i === indice} aria-controls="painel-burger" tabIndex={i === indice ? 0 : -1}
              onClick={() => ir(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") ir(indice + 1, true);
                if (e.key === "ArrowLeft") ir(indice - 1, true);
              }}
              className="group relative flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 py-3 lg:min-h-20 lg:flex-row lg:gap-4"
            >
              <span className={`absolute inset-x-1.5 top-0 h-1 rounded-full bg-current lg:inset-x-0 lg:h-1.5 lg:rounded-none ${i === indice ? "opacity-0" : "opacity-25 lg:opacity-10"}`} />
              {i === indice && <motion.span layoutId="aba-trio" className="absolute inset-x-1.5 top-0 h-1.5 rounded-full bg-coral lg:inset-x-0 lg:h-2 lg:rounded-none" />}
              <span className={`titulo text-[0.95rem] transition sm:text-xl lg:text-[1.7rem] ${i === indice ? "" : "opacity-65 group-hover:opacity-100"}`}>{d.nome}</span>
            </button>
          ))}
        </div>

        {/* Ficha do selecionado */}
        <div id="painel-burger" role="tabpanel" aria-labelledby={`aba-${p.id}`} className="margem relative order-2 grid grid-cols-[minmax(0,1fr)] gap-6 pb-20 pt-4 lg:pointer-events-none lg:order-1 lg:flex-1 lg:grid-cols-[minmax(0,14.5rem)_minmax(0,16rem)] xl:grid-cols-[minmax(0,19.5rem)_minmax(0,16rem)] lg:content-end lg:items-end lg:justify-between lg:pb-10 baixa:pb-7! [&>*]:pointer-events-auto">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.id} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.45, ease: suave } }} exit={{ opacity: 0, transition: { duration: 0.12 } }}>
              {p.selo && <p className="mb-3 w-fit -rotate-2 baixa:mb-2 rounded-md bg-cheddar px-3 py-1 font-bold text-tinta">{p.selo}</p>}
              <h3 className="titulo text-[1.9rem] leading-[1.05]! lg:text-[2.6rem] baixa:text-[1.6rem]!"><span className="sr-only">{p.nome}. </span>{cena.frase}</h3>
              <p className="mt-3 text-[1.04rem] font-medium leading-snug sr-only">{p.descricao}</p>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-x-5 gap-y-4 lg:block baixa:mt-3!">
                <Preco valor={p.preco} className="text-[2.7rem] lg:text-[4.2rem] baixa:text-[3rem]!" />
                <BotaoPedir item={p.id} tom={cena.botao} tamanho="g" className="max-lg:grow lg:mt-5 baixa:mt-3!" sobre={p.nome}>PEDIR {p.nome.toUpperCase()}</BotaoPedir>
              </div>
            </motion.div>
          </AnimatePresence>
          <motion.ul
            key={`i-${p.id}`} aria-label={`Ingredientes do ${p.nome}`} initial={reduzido ? false : "fora"} animate="dentro" transition={{ staggerChildren: 0.06, delayChildren: 0.6 }}
            onPointerLeave={() => setPreso(false)}
            className="flex flex-wrap gap-2 font-semibold lg:grid lg:mb-20 lg:gap-0 lg:justify-self-end lg:text-lg baixa:mb-0! baixa:text-base!"
          >
            {p.ingredientes.map((ing, i) => (
              <motion.li
                key={ing} ref={(el) => { itens.current[i] = el; }} variants={{ fora: { opacity: 0, x: 30 }, dentro: { opacity: 1, x: 0 } }} transition={{ duration: 0.45, ease: suave }}
                onPointerEnter={() => { setPreso(true); setIngrediente(i); }}
                className={`cursor-default leading-snug transition-[background-color,color] duration-300 max-lg:rounded-full max-lg:border-2 max-lg:border-current/40 max-lg:px-3 max-lg:py-1 max-lg:text-[0.95rem] lg:border-b-2 lg:border-current/25 lg:py-2 baixa:py-1! ${i === ingrediente && !reduzido ? "max-lg:bg-white max-lg:text-tinta lg:text-cheddar" : ""} ${i === ingrediente && cena.claro ? "lg:text-brasa!" : ""}`}
              >
                {ing}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </>
  );
}

const Mira = () => (
  <span className="relative grid size-full place-items-center">
    <span className="absolute inset-0 animate-ping rounded-full bg-white/70" />
    <span className="size-3.5 rounded-full border-[3px] border-white bg-coral shadow-[0_0_6px_#000a]" />
  </span>
);

function Ponta({ linha }: { linha: string }) {
  const [x, y] = linha.slice(linha.lastIndexOf("L") + 1).split(" ").map(Number);
  return <motion.circle cx={x} cy={y} fill="#d9643f" stroke="#fff" strokeWidth="3" initial={{ r: 0 }} animate={{ r: 7 }} transition={{ delay: 0.4, type: "spring", stiffness: 400, damping: 12 }} />;
}
