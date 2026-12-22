"use client";

import { useSyncExternalStore } from "react";

const consulta = "(prefers-reduced-motion: reduce)";

/** Prefere menos movimento? Responde "não" no servidor, para o HTML bater na hidratação. */
export const useReduzido = () =>
  useSyncExternalStore(
    (avisar) => {
      const m = matchMedia(consulta);
      m.addEventListener("change", avisar);
      return () => m.removeEventListener("change", avisar);
    },
    () => matchMedia(consulta).matches,
    () => false,
  );
