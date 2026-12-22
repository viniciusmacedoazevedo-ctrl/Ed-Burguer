import Link from "next/link";
import { linkDoPedido } from "@/data/cardapio";

const tons = {
  coral: "bg-coral text-tinta hover:bg-cheddar",
  tinta: "bg-tinta text-white hover:bg-brasa",
  claro: "bg-white text-tinta hover:bg-cheddar",
  vazado: "border-2 border-current hover:bg-white hover:text-tinta",
} as const;

const tamanhos = {
  p: "min-h-11 px-4 text-[0.9rem]",
  m: "min-h-12 px-6 text-[0.95rem]",
  g: "min-h-15 px-7 text-[1.05rem]",
} as const;

type Props = {
  href: string;
  children: React.ReactNode;
  tom?: keyof typeof tons;
  tamanho?: keyof typeof tamanhos;
  className?: string;
  /** Complemento lido só por leitores de tela. */
  sobre?: string;
};

export function Botao({ href, children, tom = "coral", tamanho = "m", className = "", sobre }: Props) {
  const classes = `prensa pao inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-bold leading-none ${tons[tom]} ${tamanhos[tamanho]} ${className}`;
  const externo = href.startsWith("http");
  const conteudo = (
    <>
      {children}
      {(sobre || externo) && <span className="sr-only">{`${sobre ? ` ${sobre}` : ""}${externo ? " (abre em nova aba)" : ""}`}</span>}
    </>
  );
  return externo ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>{conteudo}</a>
  ) : (
    <Link href={href} className={classes}>{conteudo}</Link>
  );
}

/** Todo pedido sai por aqui, sempre para a plataforma oficial. */
export function BotaoPedir({ children = "PEÇA AGORA", item, ...props }: Omit<Props, "href" | "children"> & { /** id do produto: abre direto nele. */ item?: string; children?: React.ReactNode }) {
  return <Botao href={linkDoPedido(item)} {...props}>{children}</Botao>;
}
