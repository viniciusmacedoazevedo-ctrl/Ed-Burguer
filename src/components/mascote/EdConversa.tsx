"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { destaques, precoBR } from "@/data/cardapio";
import { site } from "@/data/site";
import { avisarBurger, ouvirBurger } from "@/lib/ed";
import { ChefEd, type Pose } from "./ChefEd";
import { EdVoador } from "./EdVoador";
import type { Humor } from "./Rosto";

/** Falas curtas que aparecem nos trechos marcados com data-ed, uma vez cada. */
const dicas = {
  oi: { texto: "E aí! Já conhece a ED BURGER?", acao: "Me apresenta" },
  favoritos: { texto: "Tá com fome? Tenho umas recomendações pra você!", acao: "Quais?" },
  combos: { texto: "Não deixa de conferir nossos combos!", acao: "Ver combos", href: "/combos" },
  local: { texto: "É aqui que a chapa esquenta. Vem!" },
  escolha: { texto: "Já escolheu o seu favorito?", acao: "Me ajuda" },
  pedir: { texto: "Bora pedir?", acao: "Bora!", href: site.pedidos },
} as const;
type Dica = { texto: string; acao?: string; href?: string };

const sobreBurger: Record<string, string> = {
  "ed-salada": "Esse aqui é um dos nossos campeões de vendas!",
  "ed-bacon": "Bacon em tiras, crocante. Precisa dizer mais?",
  "ed-camarao": "Edição especial. Camarão em cima de blend de 150g.",
};

type Opcao = { rotulo: string; vai?: Etapa; href?: string; acao?: () => void };
type Etapa = "inicio" | "burger" | "combos" | "onde";
type Fala = { id: number; de: "ed" | "voce"; texto: string; burger?: number };

export function EdConversa() {
  const rota = usePathname();
  const router = useRouter();
  const [aberto, setAberto] = useState(false);
  const [dica, setDica] = useState<Dica | null>(null);
  const [humor, setHumor] = useState<Humor>("normal");
  const [encolhido, setEncolhido] = useState(false);
  const [falas, setFalas] = useState<Fala[]>([]);
  /** O gesto do Ed acompanha o trecho da página que está na tela. */
  const [poseDaVez, setPoseDaVez] = useState<Pose>("acena");
  const [etapa, setEtapa] = useState<Etapa>("inicio");
  const [qual, setQual] = useState(0);
  const [pensando, setPensando] = useState(false);
  const ditas = useRef(new Set<string>());
  const abertoRef = useRef(false);
  const botao = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const fim = useRef<HTMLDivElement>(null);
  const conta = useRef(0);
  const relogio = useRef<ReturnType<typeof setTimeout>>(undefined);
  abertoRef.current = aberto;

  const soltarDica = useCallback((chave: string, d: Dica, repete = false, tentativa = 0) => {
    if (abertoRef.current || (!repete && ditas.current.has(chave))) return;
    // O balão espera um espaço livre: nunca nasce em cima de um botão ou título.
    {
      const w = window.innerWidth, h = window.innerHeight;
      const colunas = w < 1024 ? [w * 0.3, w * 0.55] : [w - 140, w - 210, w - 290, w - 370];
      const ocupado = colunas.some((x) => [70, 105, 140, 175].some((y) => document.elementsFromPoint(x, h - y).some((el) => !el.closest("[data-ed-widget]") && el.closest("a, button, h1, h2, h3, li, .titulo"))));
      if (ocupado) {
        if (tentativa < 8 && !repete) setTimeout(() => soltarDica(chave, d, repete, tentativa + 1), 700);
        return;
      }
    }
    ditas.current.add(chave);
    setDica(d);
    setHumor("feliz");
    clearTimeout(relogio.current);
    relogio.current = setTimeout(() => { setDica(null); setHumor("normal"); }, repete && window.innerWidth < 1024 ? 2800 : 5200);
  }, []);

  useEffect(() => {
    setDica(null);
    const oi = rota === "/" ? setTimeout(() => window.scrollY < 300 && soltarDica("oi", dicas.oi), 3800) : undefined;
    const olho = new IntersectionObserver((es) => {
      for (const e of es) {
        const chave = (e.target as HTMLElement).dataset.ed as keyof typeof dicas;
        if (!e.isIntersecting || !dicas[chave]) continue;
        setPoseDaVez(({ favoritos: "aponta-esq", local: "aponta-esq", combos: "joia", pedir: "joia" } as Partial<Record<keyof typeof dicas, Pose>>)[chave] ?? "acena");
        soltarDica(chave, dicas[chave]);
      }
    }, { rootMargin: "-40% 0px -40% 0px" });
    document.querySelectorAll("[data-ed]").forEach((el) => olho.observe(el));
    return () => { clearTimeout(oi); olho.disconnect(); };
  }, [rota, soltarDica]);

  // Trocou de burger no palco? O Ed comenta.
  useEffect(() => ouvirBurger((r) => { if (r.origem === "palco") soltarDica(r.burger, { texto: sobreBurger[r.burger] }, true); }), [soltarDica]);

  // Não atrapalha: se há botão ou link por baixo, o Ed se encolhe para o canto.
  useEffect(() => {
    if (aberto) return;
    let t: ReturnType<typeof setTimeout>;
    const medir = () => {
      const x = window.innerWidth, y = window.innerHeight;
      const pontos = x < 640 ? [[30, 30], [70, 30], [110, 40], [30, 80], [70, 90], [110, 90], [60, 130]] : [[40, 40], [100, 40], [170, 50], [40, 110], [110, 120], [175, 110], [60, 190], [130, 190]];
      const ocupado = pontos.some(([dx, dy]) => document.elementsFromPoint(x - dx, y - dy).some((el) => !el.closest("[data-ed-widget]") && el.closest("a, button, [role=tab], input, li, p, h2, h3")));
      // Se já há um Ed grande em cena, o voador fica de lado.
      setEncolhido(ocupado || !!document.elementFromPoint(x / 2, y / 2)?.closest("[data-ed-sem]"));
    };
    let base = window.scrollY;
    const aoRolar = () => {
      clearTimeout(t);
      t = setTimeout(() => { base = window.scrollY; medir(); }, 140);
      if (Math.abs(window.scrollY - base) > (window.innerWidth < 1024 ? 90 : 320)) setDica(null);
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);
    return () => { clearTimeout(t); window.removeEventListener("scroll", aoRolar); window.removeEventListener("resize", aoRolar); };
  }, [aberto, rota]);

  const dizer = useCallback((texto: string, extra: Partial<Fala> = {}) => {
    setPensando(true);
    setTimeout(() => {
      setPensando(false);
      setFalas((f) => [...f, { id: ++conta.current, de: "ed", texto, ...extra }]);
    }, 480);
  }, []);

  const abrir = useCallback((em: Etapa = "inicio") => {
    setAberto(true);
    setDica(null);
    setHumor("normal");
    setFalas([]);
    setEtapa(em);
    if (em === "burger") { setQual(0); dizer(sobreBurger[destaques[0].id], { burger: 0 }); }
    else dizer("E aí! Eu sou o Ed, quem manda na chapa. O que vai ser hoje?");
    setTimeout(() => painel.current?.focus(), 60);
  }, [dizer]);

  const fechar = useCallback((focar = true) => {
    setAberto(false);
    if (focar) setTimeout(() => botao.current?.focus(), 60);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && fechar();
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [aberto, fechar]);

  useEffect(() => { fim.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [falas, pensando]);

  const levar = (id: string, depois?: () => void) => {
    fechar(false);
    const chegar = () => {
      const el = document.getElementById(id);
      if (!el) return false;
      el.scrollIntoView();
      depois?.();
      return true;
    };
    if (!chegar()) {
      router.push(`/#${id}`);
      setTimeout(() => depois?.(), 900);
    }
  };

  const verBurger = (n: number) => levar("painel-palco", () => avisarBurger({ burger: destaques[n].id, origem: "conversa" }));

  const proximo = (qual + 1) % destaques.length;
  const opcoes: Record<Etapa, Opcao[]> = {
    inicio: [
      { rotulo: "Me apresenta os campeões", vai: "burger" },
      { rotulo: "Quero um combo", vai: "combos" },
      { rotulo: "Ver o cardápio todo", href: "/cardapio" },
      { rotulo: "Onde vocês ficam?", vai: "onde" },
      { rotulo: "Bora pedir!", href: site.pedidos },
    ],
    burger: [
      { rotulo: "Ver de perto", acao: () => verBurger(qual) },
      { rotulo: `E o ${destaques[proximo].nome}?`, acao: () => { setQual(proximo); dizer(sobreBurger[destaques[proximo].id], { burger: proximo }); } },
      { rotulo: "Quero esse!", href: site.pedidos },
      { rotulo: "Voltar", vai: "inicio" },
    ],
    combos: [
      { rotulo: "Ver os combos", href: "/combos" },
      { rotulo: "Pedir agora", href: site.pedidos },
      { rotulo: "Voltar", vai: "inicio" },
    ],
    onde: [
      { rotulo: "Ver no mapa", acao: () => levar("localizacao") },
      { rotulo: "Traçar a rota", href: site.mapa.rota },
      { rotulo: "Voltar", vai: "inicio" },
    ],
  };

  const responder = (o: Opcao) => {
    setFalas((f) => [...f, { id: ++conta.current, de: "voce", texto: o.rotulo }]);
    setHumor("pisca");
    setTimeout(() => setHumor("normal"), 650);
    if (o.acao) return o.acao();
    if (!o.vai) return;
    setEtapa(o.vai);
    if (o.vai === "burger") { setQual(0); dizer(sobreBurger[destaques[0].id], { burger: 0 }); }
    if (o.vai === "combos") dizer("Boa! Burger, batata e bebida a partir de R$ 44. Veio com a turma? Casal e Amigos saem no delivery.");
    if (o.vai === "onde") dizer(`${site.endereco.rua}, ${site.endereco.bairro}. Te espero na chapa!`);
    if (o.vai === "inicio") dizer("Diz aí, o que mais?");
  };

  const pose: Pose = etapa === "burger" ? "aponta-esq" : etapa === "combos" ? "joia" : etapa === "onde" ? "aponta-esq" : "acena";

  return (
    <div data-ed-widget className="pointer-events-none fixed bottom-0 right-0 z-40 flex max-h-dvh flex-col items-end p-3 sm:p-5">
      <AnimatePresence>
        {aberto && (
          <motion.div
            ref={painel} role="dialog" aria-label="Conversa com o Ed" tabIndex={-1}
            initial={{ opacity: 0, y: 60, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 40, scale: 0.9, transition: { duration: 0.2 } }} transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="pointer-events-auto relative mt-28 flex max-h-[min(38rem,calc(100dvh-9rem))] w-[min(24rem,calc(100vw-1.5rem))] origin-bottom-right flex-col rounded-3xl rounded-br-lg bg-white text-tinta shadow-[0_24px_60px_rgb(0_0_0/0.45)] outline-none"
          >
            <div className="relative h-24 shrink-0 rounded-t-3xl bg-coral">
              <div className="absolute inset-x-0 bottom-0 top-[-7.5rem] overflow-hidden [clip-path:inset(-3rem_-3rem_0_-3rem)]">
                <ChefEd pose={pose} humor={humor} falando={pensando} className="absolute right-12 top-2 w-44" />
              </div>
              <p className="titulo absolute bottom-4 left-5 text-[1.7rem] leading-[0.9]! text-white">Fala,<br />Ed!</p>
              <button type="button" onClick={() => fechar()} aria-label="Fechar conversa" className="absolute right-2 top-2 grid size-10 place-items-center rounded-full bg-tinta text-white"><X className="size-5" /></button>
            </div>
            <div aria-live="polite" className="sem-barra flex min-h-32 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain p-4">
              {falas.map((f) => (
                <motion.div key={f.id} initial={{ opacity: 0, y: 14, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 380, damping: 24 }} className={`max-w-[86%] text-[0.98rem] leading-snug ${f.de === "ed" ? "origin-bottom-left self-start" : "origin-bottom-right self-end"}`}>
                  <p className={`rounded-2xl px-3.5 py-2.5 ${f.de === "ed" ? "rounded-bl-sm bg-gelo" : "rounded-br-sm bg-tinta text-white"}`}>{f.texto}</p>
                  {f.burger !== undefined && (
                    <button type="button" onClick={() => verBurger(f.burger!)} className="mt-2 block w-60 overflow-hidden rounded-2xl rounded-bl-sm bg-coral px-3 pb-3 pt-2 text-left">
                      <Image src={destaques[f.burger].imagem} alt="" width={800} height={545} sizes="240px" className="h-auto w-full" />
                      <span className="mt-2 flex items-baseline justify-between gap-2"><span className="titulo text-lg">{destaques[f.burger].nome}</span><span className="font-bold">R$ {precoBR(destaques[f.burger].preco)}</span></span>
                    </button>
                  )}
                </motion.div>
              ))}
              {pensando && <p aria-hidden className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-gelo px-4 py-3.5">{[0, 1, 2].map((i) => <span key={i} className="size-2 animate-bounce rounded-full bg-cinza" style={{ animationDelay: `${i * 0.12}s` }} />)}</p>}
              <div ref={fim} />
            </div>
            <div className="flex shrink-0 flex-wrap gap-2 border-t-2 border-gelo p-4">
              {opcoes[etapa].map((o) => {
                const classe = `prensa inline-flex min-h-11 items-center rounded-full px-4 text-[0.95rem] font-bold ${o.href === site.pedidos ? "bg-coral" : "bg-gelo hover:bg-cheddar"}`;
                if (!o.href) return <button key={o.rotulo} type="button" onClick={() => responder(o)} className={classe}>{o.rotulo}</button>;
                return o.href.startsWith("http")
                  ? <a key={o.rotulo} href={o.href} target="_blank" rel="noopener noreferrer" className={classe}>{o.rotulo}<span className="sr-only"> (abre em nova aba)</span></a>
                  : <Link key={o.rotulo} href={o.href} onClick={() => fechar(false)} className={classe}>{o.rotulo}</Link>;
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!aberto && (
        <motion.div animate={{ x: encolhido && !dica ? "23%" : 0, y: encolhido && !dica ? "23%" : 0, scale: encolhido && !dica ? 0.55 : 1 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} className="flex origin-bottom-right items-end gap-1">
          <div aria-live="polite">
            <AnimatePresence>
              {dica && (
                <motion.div
                  key={dica.texto} initial={{ opacity: 0, scale: 0.6, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 0.7, x: 20, transition: { duration: 0.18 } }} transition={{ type: "spring", stiffness: 380, damping: 20 }}
                  className="pointer-events-auto relative mb-24 max-w-[min(17rem,calc(100vw-7.5rem))] origin-bottom-right rounded-2xl rounded-br-sm border-[3px] border-tinta bg-white py-2.5 pl-4 pr-9 text-[0.98rem] font-medium leading-snug text-tinta"
                >
                  <p>{dica.texto}</p>
                  {dica.acao && (dica.href
                    ? <Link href={dica.href} onClick={() => setDica(null)} {...(dica.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className="mt-0.5 inline-block py-1 font-bold text-brasa underline decoration-2 underline-offset-4">{dica.acao}</Link>
                    : <button type="button" onClick={() => abrir("burger")} className="mt-0.5 block py-1 font-bold text-brasa underline decoration-2 underline-offset-4">{dica.acao}</button>)}
                  <button type="button" onClick={() => setDica(null)} aria-label="Dispensar a mensagem" className="absolute right-0 top-0 grid size-9 place-items-center"><X className="size-4" /></button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <motion.button
            ref={botao} type="button" onClick={() => abrir()} aria-haspopup="dialog" aria-label="Conversar com o Ed"
            initial={{ scale: 0, y: 80 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 220, damping: 15, delay: 1.8 }}
            whileHover={{ scale: 1.08, rotate: -4 }} whileTap={{ scale: 0.88, rotate: 8 }} onHoverStart={() => setHumor("surpreso")} onHoverEnd={() => setHumor("normal")}
            className="pointer-events-auto relative w-26 shrink-0 sm:w-44"
          >
            <EdVoador pose={poseDaVez} humor={humor} falando={!!dica} className="w-full" />
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
