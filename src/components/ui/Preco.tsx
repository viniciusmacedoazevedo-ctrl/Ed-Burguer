import { precoBR } from "@/data/cardapio";

export function Preco({ valor, aPartirDe, className = "" }: { valor: number; aPartirDe?: boolean; className?: string }) {
  return (
    <span className={`inline-flex flex-col ${className}`}>
      {aPartirDe && <span className="font-texto text-[0.8rem] font-medium leading-none tracking-normal opacity-75">a partir de</span>}
      <span className="titulo whitespace-nowrap">
        <span className="mr-[0.2em] text-[0.5em] align-[0.5em]">R$</span>
        {precoBR(valor)}
      </span>
    </span>
  );
}
