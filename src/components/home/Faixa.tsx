const frases = ["Feito na chapa", "Marcado na memória", "Seu próximo favorito está aqui", "Bora pedir"];

/** Faixa inclinada que atravessa a tela entre duas seções. */
export function Faixa() {
  const volta = frases.map((f) => <span key={f} className="flex items-center gap-6 pr-6 lg:gap-10 lg:pr-10">{f} <span className="text-white">✦</span></span>);
  return (
    <div aria-hidden className="relative z-30 -my-7 overflow-x-clip py-2 lg:mt-0 lg:-mb-10 lg:bg-tinta lg:pt-5">
      <div className="-ml-[2vw] w-[104vw] -rotate-2 overflow-hidden border-y-4 border-tinta bg-coral py-2.5 text-tinta lg:py-3.5">
        <div className="titulo flex w-max animate-[faixa_40s_linear_infinite] whitespace-nowrap text-2xl lg:text-4xl">
          {[0, 1, 2, 3].map((n) => <div key={n} className="flex items-center">{volta}</div>)}
        </div>
      </div>
    </div>
  );
}
