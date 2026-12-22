"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BotaoPedir } from "@/components/ui/Botao";
import { IconeInstagram } from "@/components/ui/IconeInstagram";
import { navegacao, site } from "@/data/site";

export function Cabecalho() {
  const rota = usePathname();
  const { scrollY } = useScroll();
  const [solto, setSolto] = useState(false);
  const [recolhido, setRecolhido] = useState(false);
  const [aberto, setAberto] = useState(false);
  const botaoMenu = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const antes = scrollY.getPrevious() ?? 0;
    setSolto(y > 40);
    if (Math.abs(y - antes) > 4) setRecolhido(y > antes && y > 500);
  });

  useEffect(() => setAberto(false), [rota]);

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botaoMenu.current?.focus();
    };
    const largura = window.matchMedia("(min-width: 1024px)");
    const aoAlargar = () => largura.matches && setAberto(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", fechar);
    largura.addEventListener("change", aoAlargar);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", fechar);
      largura.removeEventListener("change", aoAlargar);
    };
  }, [aberto]);

  const escondido = recolhido && !aberto;
  /** Na abertura a marca já ocupa a tela: o cabeçalho só a repete depois. */
  const naAbertura = rota === "/" && !solto && !aberto;

  return (
    <header
      data-recolhido={escondido}
      className={`fixed inset-x-0 top-0 z-50 text-white transition-transform duration-500 ease-prensa focus-within:translate-y-0 ${naAbertura ? "text-tinta!" : ""} ${escondido ? "-translate-y-full" : ""}`}
    >
      <div className={`absolute inset-0 -z-10 origin-top bg-tinta transition-transform duration-500 ease-prensa ${solto && !aberto ? "" : "scale-y-0"}`} />

      <div className={`margem relative z-10 flex items-center justify-between gap-4 transition-[padding] duration-500 ease-prensa ${solto ? "py-2.5" : "py-3.5 lg:py-5"}`}>
        <Link href="/" className="group flex items-center gap-2 sm:gap-3" aria-label="Ed Burger, página inicial">
          <Image
            src="/marca/mascote.svg" alt="" width={138} height={149} unoptimized
            className={`w-auto transition-all duration-500 ease-prensa group-hover:-rotate-6 ${naAbertura ? "h-0 opacity-0" : solto ? "h-13 lg:h-16" : "h-14 lg:h-22"}`}
          />
          <span className={`titulo text-[1.02rem] leading-[0.88]! transition-opacity duration-300 max-[374px]:sr-only sm:text-2xl lg:text-[1.75rem] ${naAbertura ? "opacity-0" : ""}`}>ED<br />BURGER</span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[1.02rem] font-semibold xl:gap-9">
            {navegacao.map((item) => {
              const atual = item.href === rota;
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={atual ? "page" : undefined} className="group relative block py-2">
                    {item.rotulo}
                    <span className={`absolute inset-x-0 bottom-0.5 h-1 origin-left rounded-full transition-transform duration-400 ease-prensa group-hover:scale-x-100 ${naAbertura ? "bg-tinta" : "bg-coral"} ${atual ? "" : "scale-x-0"}`} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <a
            href={site.instagram.url} target="_blank" rel="noopener noreferrer"
            aria-label={`Instagram ${site.instagram.usuario} (abre em nova aba)`}
            className="grid size-11 place-items-center transition duration-300 hover:-rotate-8"
          >
            <IconeInstagram className="size-7" />
          </a>
          <BotaoPedir tamanho="p" tom={aberto || naAbertura ? "tinta" : "coral"} />
          <button
            ref={botaoMenu} type="button" onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto} aria-controls="menu-movel" aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="-mr-2 grid size-11 place-items-center lg:hidden"
          >
            {aberto ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {aberto && (
          <motion.div
            id="menu-movel"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.2, 0.9, 0.25, 1] }}
            className="fixed inset-0 z-0 h-dvh overflow-y-auto bg-coral text-tinta lg:hidden"
          >
            <nav aria-label="Menu" className="margem flex min-h-full flex-col justify-between gap-8 pb-8 pt-24">
              <ul>
                {navegacao.map((item, i) => (
                  <motion.li
                    key={item.href} className="origin-bottom"
                    initial={{ opacity: 0, scaleY: 1.8 }} animate={{ opacity: 1, scaleY: 1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 18, delay: 0.12 + i * 0.05 }}
                  >
                    <Link href={item.href} onClick={() => setAberto(false)} aria-current={item.href === rota ? "page" : undefined} className="titulo block py-2 text-[clamp(2rem,10.5vw,3.5rem)] aria-[current=page]:text-white">
                      {item.rotulo}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-xl font-bold">
                <IconeInstagram className="size-9" /> {site.instagram.usuario}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
