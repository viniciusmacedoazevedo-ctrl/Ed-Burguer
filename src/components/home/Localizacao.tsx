"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Clock, Navigation, RotateCcw, Wallet } from "lucide-react";
import type { Map as Mapa, Marker } from "maplibre-gl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Botao } from "@/components/ui/Botao";
import { IconeWhatsApp } from "@/components/ui/IconeWhatsApp";
import { horario, site } from "@/data/site";
import { caminho, estiloMapa } from "@/lib/mapa";
import { useReduzido } from "@/lib/useReduzido";

const destino = site.mapa.ponto;
/** As três tomadas da chegada: a cidade, o bairro, a porta. */
const tomadas = [
  { rotulo: "Natal/RN", titulo: "Natal" },
  { rotulo: "Tirol", titulo: "Tirol" },
  { rotulo: "432", titulo: "Rua Jundiaí, 432" },
] as const;

export function Localizacao() {
  const secao = useRef<HTMLElement>(null);
  const caixa = useRef<HTMLDivElement>(null);
  const mapa = useRef<Mapa | null>(null);
  const pino = useRef<Marker | null>(null);
  const tempos = useRef<ReturnType<typeof setTimeout>[]>([]);
  const quadro = useRef(0);
  const reduzido = useReduzido();
  const perto = useInView(secao, { once: true, margin: "600px 0px" });
  const visivel = useInView(secao, { once: true, amount: 0.45 });
  const [pronto, setPronto] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const [tomada, setTomada] = useState(0);

  useEffect(() => {
    if (!perto || mapa.current) return;
    let vivo = true;
    (async () => {
      try {
        const ml = await import("maplibre-gl");
        if (!vivo || !caixa.current) return;
        ml.setWorkerUrl("/mapa/maplibre-gl-worker.mjs");
        const m = new ml.Map({
          container: caixa.current, style: estiloMapa, center: [-35.235, -5.81], zoom: 9.9, attributionControl: { compact: true },
          cooperativeGestures: true, maxPitch: 65, fadeDuration: 150,
          locale: { "CooperativeGesturesHandler.WindowsHelpText": "Use Ctrl + rolagem para aproximar o mapa", "CooperativeGesturesHandler.MacHelpText": "Use ⌘ + rolagem para aproximar o mapa", "CooperativeGesturesHandler.MobileHelpText": "Use dois dedos para mover o mapa" },
        });
        mapa.current = m;
        m.once("load", () => {
          // No celular os créditos do mapa começam recolhidos no botão de informação.
          if (window.innerWidth < 1024) caixa.current?.querySelector(".maplibregl-compact-show")?.classList.remove("maplibregl-compact-show");
          if (vivo) setPronto(true);
        });
        // Sem resposta do servidor de mapas, entra o mapa do Google.
        tempos.current.push(setTimeout(() => { if (vivo && !m.loaded() && !m.isStyleLoaded()) setFalhou(true); }, 15000));
        const el = document.createElement("a");
        el.className = "pino";
        el.href = site.mapa.rota;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.setAttribute("aria-label", "Abrir a rota até a Ed Burger no Google Maps (abre em nova aba)");
        el.innerHTML = `<span><svg viewBox="0 0 120 150" width="104"><path d="M60 146C46 122 6 100 6 58a54 54 0 0 1 108 0c0 42-40 64-54 88Z" fill="#d9643f" stroke="#fff" stroke-width="6"/><image href="/marca/mascote.svg" x="18" y="12" width="84" height="92"/></svg></span>`;
        pino.current = new ml.Marker({ element: el, anchor: "bottom" }).setLngLat(destino);
      } catch {
        if (vivo) setFalhou(true);
      }
    })();
    return () => { vivo = false; };
  }, [perto]);

  useEffect(() => () => { tempos.current.forEach(clearTimeout); cancelAnimationFrame(quadro.current); mapa.current?.remove(); mapa.current = null; }, []);

  const riscar = useCallback((p: number) => {
    const fonte = mapa.current?.getSource("caminho") as { setData?: (d: unknown) => void } | undefined;
    fonte?.setData?.(caminho(p));
  }, []);

  const chegar = useCallback(() => {
    const m = mapa.current;
    if (!m) return;
    tempos.current.forEach(clearTimeout);
    cancelAnimationFrame(quadro.current);
    const largo = window.innerWidth >= 1024;
    const fim = { center: destino, zoom: largo ? 17.1 : 16.5, pitch: 56, bearing: -24, offset: (largo ? [window.innerWidth * 0.17, 90] : [0, 110]) as [number, number] };
    if (reduzido) {
      m.jumpTo({ center: destino, zoom: fim.zoom, pitch: 0 });
      riscar(1);
      pino.current?.addTo(m);
      setTomada(2);
      return;
    }
    pino.current?.remove();
    riscar(0);
    setTomada(0);
    m.jumpTo({ center: [-35.235, -5.81], zoom: 9.9, pitch: 0, bearing: 0 });
    const em = (ms: number, fn: () => void) => tempos.current.push(setTimeout(fn, ms));
    em(1300, () => { setTomada(1); m.flyTo({ center: [-35.2005, -5.7935], zoom: 13.6, pitch: 26, bearing: -8, duration: 2900, essential: true }); });
    em(4700, () => {
      m.flyTo({ ...fim, duration: 3600, essential: true });
      const t0 = performance.now();
      const passo = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - t0 - 700) / 2700));
        riscar(1 - (1 - p) ** 2);
        if (p < 1) quadro.current = requestAnimationFrame(passo);
      };
      quadro.current = requestAnimationFrame(passo);
    });
    em(6900, () => setTomada(2));
    em(7900, () => pino.current?.addTo(m));
  }, [reduzido, riscar]);

  useEffect(() => { if (pronto && visivel) chegar(); }, [pronto, visivel, chegar]);

  // Sem mapa animado não se perde a informação.
  const etapa = falhou ? 2 : tomada;

  return (
    <section ref={secao} id="localizacao" data-ed="local" aria-labelledby="titulo-local" className="relative isolate flex min-h-svh flex-col overflow-clip bg-[#191615] text-white">
      <h2 id="titulo-local" className="sr-only">Onde fica: {site.endereco.rua}, {site.endereco.bairro}, {site.endereco.cidade}/{site.endereco.uf}</h2>
      <div className="relative h-[78svh] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        {falhou
          ? <iframe title={`Mapa: ${site.endereco.completo}`} src={site.mapa.incorporado} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" />
          : <div ref={caixa} role="region" aria-label={`Mapa animado até ${site.endereco.completo}`} className={`absolute! inset-0 transition-opacity duration-1000 ${pronto ? "" : "opacity-0"}`} />}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#191615,transparent_30%,transparent_72%,#191615)] lg:bg-[linear-gradient(to_right,#191615_4%,#191615cc_30%,transparent_60%)]" />
      </div>

      <div className="margem pointer-events-none relative flex flex-1 flex-col max-lg:absolute max-lg:inset-x-0 max-lg:top-0 max-lg:pt-12 lg:justify-center lg:pt-24">
        <ol aria-hidden className="flex items-center gap-2 font-semibold lg:mb-7">
          {tomadas.map((t, i) => (
            <li key={t.rotulo} className="flex items-center gap-2">
              {i > 0 && <span className="relative h-1 w-7 overflow-hidden rounded-full bg-white/25 lg:w-12"><span className="absolute inset-0 origin-left bg-coral transition-transform duration-[1.4s]" style={{ transform: `scaleX(${etapa >= i ? 1 : 0})` }} /></span>}
              <span className={`transition-colors duration-500 ${etapa >= i ? "text-white" : "text-white/40"}`}>{t.rotulo}</span>
            </li>
          ))}
        </ol>
        <div aria-hidden className="mt-3 min-h-[2.1em] text-[12.5vw] leading-[0.95] lg:mt-0 lg:text-[7.6vw]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={etapa} className="titulo max-w-[6.4em] leading-[0.95]!" initial="fora" animate="dentro" exit={{ opacity: 0, scale: 1.25, filter: "blur(10px)", transition: { duration: 0.35 } }} transition={{ staggerChildren: 0.035 }}>
              {tomadas[etapa].titulo.split(" ").map((palavra, i) => (
                <span key={i} className="inline-block whitespace-nowrap">
                  {palavra.split("").map((l, j) => (
                    <motion.span key={j} className="inline-block origin-bottom" variants={{ fora: { opacity: 0, scaleY: 1.9, y: -30 }, dentro: { opacity: 1, scaleY: 1, y: 0, transition: { type: "spring", stiffness: 380, damping: 17 } } }}>{l}</motion.span>
                  ))}
                  <span className="inline-block w-[0.24em]" />
                </span>
              ))}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="margem relative pt-6 pb-14 lg:mt-0 lg:pb-14">
        <p className="text-xl font-semibold lg:text-2xl"><span className="lg:sr-only">{site.endereco.rua}. </span>{site.endereco.bairro}, {site.endereco.cidade}/{site.endereco.uf}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Botao href={site.mapa.rota} tamanho="g" className="max-sm:w-full" sobre="no Google Maps"><Navigation className="size-5" aria-hidden /> COMO CHEGAR</Botao>
          {!falhou && !reduzido && (
            <button type="button" onClick={chegar} disabled={!pronto} className="inline-flex min-h-11 items-center gap-2 font-semibold disabled:opacity-40"><RotateCcw className="size-4.5" aria-hidden /> <span className="risco">Ver a chegada de novo</span></button>
          )}
        </div>
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5 text-white/85 lg:max-w-[44rem]">
          <div className="max-w-68">
            <dt className="flex items-center gap-2 font-bold text-white"><Clock className="size-5" aria-hidden /> Horário</dt>
            <dd className="mt-1">{horario ? horario.texto : <>Confira se estamos abertos na <a href={site.pedidos} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4">página de pedidos<span className="sr-only"> (abre em nova aba)</span></a>.</>}</dd>
          </div>
          <div className="max-w-68">
            <dt className="flex items-center gap-2 font-bold text-white"><Wallet className="size-5" aria-hidden /> Pagamento</dt>
            <dd className="mt-1">Dinheiro, Pix, cartão de crédito e de débito.</dd>
          </div>
        </dl>
        <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-[0.98rem] text-white/75 hover:text-white">
          <IconeWhatsApp className="size-4.5" /> <span className="risco">{site.whatsapp.numero}</span><span className="sr-only"> no WhatsApp (abre em nova aba)</span>
        </a>
      </div>
    </section>
  );
}
