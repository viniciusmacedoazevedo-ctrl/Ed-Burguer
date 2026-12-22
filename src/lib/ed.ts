/** Recados entre as seções e o Chef Ed, sem acoplar um ao outro. */
export type Recado = { burger: string; origem: "palco" | "conversa" };

const canal = "ed:burger";

export const avisarBurger = (r: Recado) => window.dispatchEvent(new CustomEvent<Recado>(canal, { detail: r }));

export function ouvirBurger(fn: (r: Recado) => void) {
  const h = (e: Event) => fn((e as CustomEvent<Recado>).detail);
  window.addEventListener(canal, h);
  return () => window.removeEventListener(canal, h);
}
