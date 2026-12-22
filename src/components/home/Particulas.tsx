"use client";

import { useEffect, useRef } from "react";

type Tipo = "salada" | "bacon" | "camarao";
type P = { x: number; y: number; vx: number; vy: number; r: number; g: number; vg: number; vida: number; folha: number };

const quantas: Record<Tipo, number> = { salada: 30, bacon: 70, camarao: 26 };

/**
 * O ar de cada cena: respingo e alface no Salada, fagulha no Bacon,
 * luz dourada lenta no Camarão. Só anima quando a seção está à vista.
 */
export function Particulas({ cena, ativo }: { cena: Tipo; ativo: boolean }) {
  const tela = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = tela.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx || !ativo) return;
    const escala = Math.min(window.devicePixelRatio, 1.5);
    const w = (c.width = c.clientWidth * escala);
    const h = (c.height = c.clientHeight * escala);
    const u = Math.min(w, h * 1.4) / 1000;
    const folhas = cena === "salada" ? ["alface-1", "alface-2"].map((n) => Object.assign(new window.Image(), { src: `/images/campanha/${n}.webp` })) : [];

    const nova = (inicio: boolean, i: number): P => {
      const z = Math.random();
      if (cena === "salada") {
        const folha = i < 9 ? i % 2 : -1;
        return { x: Math.random() * w, y: -h * (0.05 + Math.random() * (folha >= 0 ? 0.35 : 0.8)), vx: (Math.random() - 0.5) * 1.6 * u, vy: (folha >= 0 ? 7 + z * 6 : 9 + z * 8) * u, r: (folha >= 0 ? 50 + z * 90 : 2 + z * 4) * u, g: Math.random() * 6, vg: (Math.random() - 0.5) * 0.07, vida: 1, folha };
      }
      if (cena === "bacon") return { x: w * (0.5 + (Math.random() - 0.5) * 0.9), y: inicio ? h * Math.random() : h * (0.7 + Math.random() * 0.3), vx: (Math.random() - 0.5) * 1.2 * u, vy: -(1 + z * 3.4) * u, r: (1 + z * 2.6) * u, g: Math.random() * 6, vg: 0.03 + Math.random() * 0.05, vida: 0.4 + Math.random() * 0.6, folha: -1 };
      return { x: Math.random() * w, y: Math.random() * h * 0.75, vx: (Math.random() - 0.5) * 0.35 * u, vy: -(0.1 + z * 0.3) * u, r: (5 + z * 20) * u, g: Math.random() * 6, vg: 0.008 + Math.random() * 0.014, vida: 0.1 + Math.random() * 0.25, folha: -1 };
    };

    const lista = Array.from({ length: quantas[cena] }, (_, i) => nova(true, i));
    let quadro = 0;
    let antes = performance.now();
    const passo = (agora: number) => {
      const dt = Math.min(3, (agora - antes) / 16.7);
      antes = agora;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = cena === "salada" ? "source-over" : "lighter";
      let vivas = 0;
      lista.forEach((p, i) => {
        p.g += p.vg * dt;
        p.x += (p.vx + (cena === "bacon" ? Math.sin(p.g) * 0.9 * u : 0)) * dt;
        p.y += p.vy * dt;
        if (cena === "salada") {
          p.vy += 0.16 * u * dt;
          if (p.y > h * 1.1) return; // chuva única, na chegada
          vivas++;
          if (p.folha >= 0) {
            const im = folhas[p.folha];
            if (!im.complete || !im.naturalWidth) return;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.g);
            const q = p.r * 2;
            ctx.drawImage(im, -q / 2, -q / 2, q, (q * im.naturalHeight) / im.naturalWidth);
            ctx.restore();
          } else {
            const g = ctx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.4, 0, p.x, p.y, p.r);
            g.addColorStop(0, "#fffffff2"); g.addColorStop(0.5, "#ffffff59"); g.addColorStop(1, "#ffffffb3");
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 0.8, p.r * 1.25, 0, 0, 7); ctx.fill();
          }
          return;
        }
        vivas++;
        if (cena === "bacon") {
          p.vida -= 0.0045 * dt;
          if (p.vida <= 0 || p.y < -20) Object.assign(p, nova(false, i));
          ctx.globalAlpha = Math.max(0, p.vida) * (0.6 + 0.4 * Math.sin(p.g * 5));
          ctx.fillStyle = "#ff6a1f40"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.4, 0, 7); ctx.fill();
          ctx.fillStyle = "#ffc46b"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
        } else {
          if (p.y < -40) p.y = h * 0.75;
          ctx.globalAlpha = p.vida * (0.5 + 0.5 * Math.sin(p.g));
          ctx.fillStyle = "#ffcf85"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
        }
        ctx.globalAlpha = 1;
      });
      if (vivas) quadro = requestAnimationFrame(passo);
    };
    const espera = setTimeout(() => { antes = performance.now(); quadro = requestAnimationFrame(passo); }, 250);
    return () => { clearTimeout(espera); cancelAnimationFrame(quadro); ctx.clearRect(0, 0, w, h); };
  }, [cena, ativo]);

  return <canvas ref={tela} aria-hidden className="pointer-events-none absolute inset-0 z-30 size-full" />;
}
