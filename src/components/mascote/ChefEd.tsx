"use client";

import { AnimatePresence, motion } from "motion/react";
import { Rosto, type Humor } from "./Rosto";

export type Pose = "acena" | "aponta-dir" | "aponta-esq" | "joia" | "parado";

const K = "#1a1a1a", C = "#d9643f", B = "#a93f33";
const molaBraco = { type: "spring", stiffness: 210, damping: 15 } as const;

const Manga = ({ d }: { d: string }) => (
  <g fill="none"><path d={d} stroke={K} strokeWidth="132" /><path d={d} stroke="#fff" strokeWidth="110" /></g>
);

const dedos = ["M-152 596L-206 512", "M-152 590L-166 484", "M-140 590L-120 488", "M-120 606L-74 526", "M-128 640L-56 612"];

function Mao({ joia }: { joia?: boolean }) {
  const d = joia ? ["M-158 604L-164 492"] : dedos;
  return (
    <>
      <g fill="none">
        <path d="M-148 730L-144 626" stroke={K} strokeWidth="84" />
        {d.map((x) => <path key={x} d={x} stroke={K} strokeWidth="58" />)}
        <circle cx="-140" cy="618" r={joia ? 70 : 58} fill={K} />
        <path d="M-148 740L-144 626" stroke={C} strokeWidth="62" />
        <circle cx="-140" cy="618" r={joia ? 59 : 47} fill={C} />
        {d.map((x) => <path key={x} d={x} stroke={C} strokeWidth="36" />)}
      </g>
      {joia
        ? <path d="M-132 584C-108 578-92 586-90 600M-128 612C-104 606-88 614-87 628M-128 640C-108 634-94 642-94 654" stroke={K} strokeWidth="8" fill="none" />
        : <path d="M-160 640C-150 654-130 656-116 644" stroke={B} strokeWidth="8" fill="none" />}
    </>
  );
}

/** Braço levantado, do lado esquerdo de quem vê. */
function BracoErguido({ joia }: { joia?: boolean }) {
  return (
    <motion.g style={{ transformBox: "view-box", transformOrigin: "156px 1036px" }} initial={{ rotate: -70 }} animate={{ rotate: 0 }} exit={{ rotate: -70, opacity: 0 }} transition={molaBraco}>
      <Manga d="M36 846C0 912-90 960-140 900C-170 860-160 850-152 812" />
      <path d="M34 846L62 836" stroke="#fff" strokeWidth="112" fill="none" />
      <motion.g
        style={{ transformBox: "view-box", transformOrigin: "-30px 910px" }}
        animate={joia ? { rotate: [0, -7, 0], y: [0, -10, 0] } : { rotate: [0, -16, 13, -14, 10, 0] }}
        transition={joia ? { duration: 0.6, repeat: Infinity, repeatDelay: 2.2 } : { duration: 1.7, repeat: Infinity, repeatDelay: 1.9, ease: "easeInOut" }}
      >
        <Mao joia={joia} />
      </motion.g>
      <path d="M-222 742L-84 736L-82 786L-220 794Z" fill="#fff" stroke={K} strokeWidth="11" />
      <path d="M-84 868C-60 880-40 876-20 860" stroke={K} strokeWidth="8" fill="none" />
    </motion.g>
  );
}

/** Braço apontando para a direita. Espelhado, aponta para a esquerda. */
function BracoAponta() {
  return (
    <motion.g style={{ transformBox: "view-box", transformOrigin: "758px 1036px" }} initial={{ rotate: 60 }} animate={{ rotate: 0 }} exit={{ rotate: 60, opacity: 0 }} transition={molaBraco}>
      <motion.g animate={{ x: [0, 16, 0], rotate: [0, -3, 0] }} transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 0.7, ease: "easeInOut" }}>
        <Manga d="M638 846C670 900 735 900 766 856" />
        <path d="M640 846L614 836" stroke="#fff" strokeWidth="112" fill="none" />
        <circle cx="584" cy="850" r="13" fill={K} />
        <g fill="none">
          <path d="M800 800L850 740" stroke={K} strokeWidth="84" /><circle cx="872" cy="722" r="68" fill={K} /><path d="M890 690L1020 640" stroke={K} strokeWidth="60" /><path d="M850 690L862 628" stroke={K} strokeWidth="58" />
          <path d="M796 804L850 740" stroke={C} strokeWidth="62" /><circle cx="872" cy="722" r="57" fill={C} /><path d="M890 690L1020 640" stroke={C} strokeWidth="38" /><path d="M850 694L862 628" stroke={C} strokeWidth="36" />
        </g>
        <path d="M896 716C916 706 926 712 924 726C920 738 904 744 892 742M888 752C906 744 914 752 908 764C902 774 890 778 880 776" stroke={K} strokeWidth="8" fill="none" />
        <path d="M744 762L840 842L806 884L708 802Z" fill="#fff" stroke={K} strokeWidth="11" />
      </motion.g>
    </motion.g>
  );
}

const Descanso = () => (
  <g><Manga d="M618 830C690 930 720 1040 660 1200" /><path d="M596 960C606 1010 606 1060 598 1100" stroke={K} strokeWidth="8" fill="none" /></g>
);

/**
 * Chef Ed de corpo inteiro (da cintura para cima): a mascote original com
 * chapéu, dólmã e avental. Pose e humor mudam com animação.
 */
export function ChefEd({ pose = "acena", humor, falando, className = "", titulo }: { pose?: Pose; humor?: Humor; falando?: boolean; className?: string; titulo?: string }) {
  const esquerda = pose === "acena" || pose === "joia" || pose === "aponta-esq";
  return (
    <svg viewBox="-120 -190 912 1370" className={`overflow-visible ${className}`} strokeLinecap="round" strokeLinejoin="round" {...(titulo ? { role: "img", "aria-label": titulo } : { "aria-hidden": true })}>
      <svg x="-420" y="-190" width="1512" height="1370" viewBox="-420 -190 1512 1370">
        {pose !== "aponta-dir" && <Descanso />}
        {!esquerda && <g transform="translate(672 0) scale(-1 1)"><Descanso /></g>}
        <image href="/marca/ed-corpo.svg" x="-120" y="640" width="912" height="540" />
        <AnimatePresence initial={false}>
          {(pose === "acena" || pose === "joia") && <BracoErguido key={pose} joia={pose === "joia"} />}
          {pose === "aponta-dir" && <BracoAponta key="d" />}
          {pose === "aponta-esq" && <g key="e" transform="translate(672 0) scale(-1 1)"><BracoAponta /></g>}
        </AnimatePresence>
        <Cabeca humor={humor} falando={falando} lado={pose === "aponta-dir" ? 4 : pose === "aponta-esq" ? -5 : 0} />
      </svg>
    </svg>
  );
}

/** Cabeça com chapéu, que balança a partir do pescoço. */
function Cabeca({ humor, falando, lado = 0 }: { humor?: Humor; falando?: boolean; lado?: number }) {
  return (
    <motion.g
      style={{ transformBox: "fill-box", transformOrigin: "48% 88%" }}
      animate={falando ? { rotate: [lado, lado - 3.5, lado + 3, lado - 2, lado], y: [0, 8, 0, 6, 0] } : { rotate: [lado, lado + 2, lado, lado - 1.6, lado], y: [0, 3, 0, 3, 0] }}
      transition={{ duration: falando ? 0.9 : 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <g transform="scale(.5376)"><Rosto humor={humor} /></g>
      <image href="/marca/ed-chapeu.svg" x="-20" y="-190" width="660" height="410" />
    </motion.g>
  );
}

/** Só a cabeça do chef, para o botão de conversa e o marcador do mapa. */
export function CabecaChef({ humor, falando, className = "" }: { humor?: Humor; falando?: boolean; className?: string }) {
  return (
    <svg viewBox="-20 -190 760 1000" className={`overflow-visible ${className}`} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <Cabeca humor={humor} falando={falando} />
    </svg>
  );
}
