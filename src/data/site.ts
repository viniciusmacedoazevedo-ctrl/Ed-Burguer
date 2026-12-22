/** Informações oficiais da marca. Tudo que muda no dia a dia fica aqui. */

const enderecoCompleto = "Rua Jundiaí, 432, Tirol, Natal - RN";

export const site = {
  nome: "Ed Burger",
  segmento: "Hamburgueria artesanal",
  pedidos: "https://edburger.com.br/edburger",
  instagram: {
    usuario: "@edburgerof",
    url: "https://www.instagram.com/edburgerof/",
  },
  whatsapp: {
    numero: "(84) 99652-6189",
    url: "https://wa.me/5584996526189",
    e164: "+5584996526189",
  },
  endereco: {
    rua: "Rua Jundiaí, 432",
    bairro: "Tirol",
    cidade: "Natal",
    uf: "RN",
    completo: enderecoCompleto,
  },
  mapa: {
    rota: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Ed Burger, ${enderecoCompleto}`)}`,
    avaliacoes: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Ed Burger, ${enderecoCompleto}`)}`,
    /** Coordenada cadastrada na plataforma oficial de pedidos: [longitude, latitude]. */
    ponto: [-35.20246, -5.789223] as [number, number],
    incorporado: `https://www.google.com/maps?q=${encodeURIComponent(enderecoCompleto)}&z=17&hl=pt-BR&output=embed`,
  },
  pagamento: ["Dinheiro", "Pix", "Cartão de crédito", "Cartão de débito"],
} as const;

/**
 * HORÁRIO DE FUNCIONAMENTO
 *
 * Os materiais da marca se contradizem:
 *   "todos-os-dias"   segunda a domingo, das 15h às 23h (aba Horário)
 *   "terca-a-domingo" terça a domingo, das 18h às 23h (aba Sobre)
 *
 * O restaurante confirmou "todos-os-dias". Para mudar, troque `horarioConfirmado`
 * por outra chave; com `null`, o site não mostra horário nenhum.
 */
export const horarios = {
  "todos-os-dias": {
    texto: "Todos os dias, das 15h às 23h",
    dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    abre: "15:00",
    fecha: "23:00",
  },
  "terca-a-domingo": {
    texto: "Terça a domingo, das 18h às 23h",
    dias: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    abre: "18:00",
    fecha: "23:00",
  },
} as const;

export const horarioConfirmado: keyof typeof horarios | null = "todos-os-dias";

export const horario = horarioConfirmado ? horarios[horarioConfirmado as keyof typeof horarios] : null;

export const navegacao = [
  { rotulo: "Início", href: "/" },
  { rotulo: "Cardápio", href: "/cardapio" },
  { rotulo: "Destaques", href: "/#favoritos" },
  { rotulo: "Combos", href: "/combos" },
  { rotulo: "Avaliações", href: "/#avaliacoes" },
  { rotulo: "Localização", href: "/#localizacao" },
] as const;

/** Endereço público do site, usado em SEO. Defina NEXT_PUBLIC_SITE_URL ao publicar. */
export const urlDoSite =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
