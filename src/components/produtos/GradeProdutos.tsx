"use client";

import { useCallback, useState } from "react";
import type { Produto } from "@/data/cardapio";
import { Cartao } from "./Cartao";
import { DetalheProduto } from "./DetalheProduto";

/** Grade de cartões com a ficha do produto. `destaque` alarga o primeiro. */
export function GradeProdutos({ produtos, destaque, colunas = "lg:grid-cols-4" }: { produtos: Produto[]; destaque?: boolean; colunas?: string }) {
  const [ficha, setFicha] = useState<Produto | null>(null);
  const fechar = useCallback(() => setFicha(null), []);
  return (
    <>
      <div className={`grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6 ${colunas}`}>
        {produtos.map((p, i) => <Cartao key={p.id} p={p} i={i} largo={destaque && i === 0} abrir={setFicha} />)}
      </div>
      {ficha && <DetalheProduto key={ficha.id} produto={ficha} aoFechar={fechar} />}
    </>
  );
}
