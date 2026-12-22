"use client";

import { motion } from "motion/react";
import { ChefEd, type Pose } from "./ChefEd";
import type { Humor } from "./Rosto";

/** O Ed a bordo de um burger voador: é ele que acompanha a visita. */
export function EdVoador({ pose, humor, falando, className = "" }: { pose: Pose; humor?: Humor; falando?: boolean; className?: string }) {
  return (
    <motion.span aria-hidden className={`relative block aspect-[4/5] ${className}`} animate={{ y: [0, -12, 0], rotate: [-2.5, 2.5, -2.5] }} transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}>
      <ChefEd pose={pose} humor={humor} falando={falando} className="absolute left-[19%] top-0 w-[62%]" />
      <svg viewBox="0 0 400 180" className="absolute inset-x-0 bottom-0 w-full" stroke="#161616" strokeWidth="9" strokeLinejoin="round">
        <path d="M22 62C10 30 46 12 74 28C104 6 136 10 158 26C188 8 222 8 246 26C276 8 306 10 330 28C360 14 392 34 378 64L352 84L300 74L246 90L196 74L142 90L92 74L44 86Z" fill="#8fb544" />
        <rect x="30" y="66" width="340" height="46" rx="23" fill="#7a3b26" />
        <path d="M70 66H330L292 96L250 70L206 100L166 70L122 92Z" fill="#f6b02c" />
        <path d="M36 112H364C368 152 330 172 292 172H108C70 172 32 152 36 112Z" fill="#e9a04c" />
        <path d="M66 134C72 146 86 152 102 153" fill="none" stroke="#ffd18a" strokeLinecap="round" />
      </svg>
    </motion.span>
  );
}
