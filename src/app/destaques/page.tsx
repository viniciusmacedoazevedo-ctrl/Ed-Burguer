import type { Metadata } from "next";
import { Suspense } from "react";
import { Palco } from "@/components/produtos/Palco";

export const metadata: Metadata = {
  title: "Destaques: ED Salada, ED Bacon e ED Camarão",
  description: "Conheça os três burgers de 150g mais queridos da Ed Burger, em Natal/RN: ED Salada (R$ 34), ED Bacon (R$ 36) e ED Camarão (R$ 45).",
  alternates: { canonical: "/destaques" },
};

export default function PaginaDestaques() {
  return (
    <Suspense fallback={<div className="min-h-svh bg-gelo" />}>
      <Palco />
    </Suspense>
  );
}
