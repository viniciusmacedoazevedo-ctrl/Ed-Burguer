/** Cardápio oficial. Nomes, descrições e preços transcritos do material da marca. */

import { site } from "./site";

export type Selo = "Mais pedido" | "Recomendado" | "Campeão de vendas" | "Edição especial";

export type Produto = {
  id: string;
  nome: string;
  /** Frase que acompanha o nome no cardápio original. */
  chamada?: string;
  descricao: string;
  ingredientes: string[];
  /** Peso do blend, quando o produto leva carne. */
  peso?: string;
  /** Em reais. */
  preco: number;
  aPartirDe?: boolean;
  selo?: Selo;
  soDelivery?: boolean;
  imagem: string;
};

export type Categoria = {
  id: string;
  nome: string;
  curto: string;
  nota: string;
  produtos: Produto[];
};

const img = (id: string) => `/images/produtos/${id}.webp`;

export const smash: Produto[] = [
  {
    id: "smash-pcq", nome: "Smash PCQ", chamada: "Pão, carne, queijo. Criançada amaaa!",
    descricao: "Pão brioche, blend de 75g prensadinho na chapa e queijo cheddar.",
    ingredientes: ["Pão brioche", "Blend de 75g prensadinho na chapa", "Queijo cheddar"],
    peso: "75g", preco: 22, imagem: img("smash-pcq"),
  },
  {
    id: "smash-acebolado", nome: "Smash Acebolado",
    descricao: "Pão brioche, blend de 75g prensadinho na chapa, queijo cheddar, cebola roxa e barbecue.",
    ingredientes: ["Pão brioche", "Blend de 75g prensadinho na chapa", "Queijo cheddar", "Cebola roxa", "Barbecue"],
    peso: "75g", preco: 26, selo: "Recomendado", imagem: img("smash-acebolado"),
  },
  {
    id: "smash-classico", nome: "Smash Clássico", chamada: "Quem ama picleeeees!",
    descricao: "Pão brioche, blend de 75g prensadinho na chapa, queijo cheddar, cebola branca em cubos, picles, mostarda e ketchup.",
    ingredientes: ["Pão brioche", "Blend de 75g prensadinho na chapa", "Queijo cheddar", "Cebola branca em cubos", "Picles", "Mostarda", "Ketchup"],
    peso: "75g", preco: 26, imagem: img("smash-classico"),
  },
  {
    id: "smash-bacon", nome: "Smash Bacon", chamada: "Todo mundo ama bacon!",
    descricao: "Pão brioche, blend de 75g prensadinho na chapa, queijo cheddar e bacon em tiras crocante.",
    ingredientes: ["Pão brioche", "Blend de 75g prensadinho na chapa", "Queijo cheddar", "Bacon em tiras crocante"],
    peso: "75g", preco: 28, selo: "Mais pedido", imagem: img("smash-bacon"),
  },
];

export const burgers: Produto[] = [
  {
    id: "ed-salada", nome: "ED Salada", chamada: "O fitness.",
    descricao: "Pão brioche, blend de 150g, queijo cheddar, alface americano, tomate, cebola roxa e molho.",
    ingredientes: ["Pão brioche", "Blend de 150g", "Queijo cheddar", "Alface americano", "Tomate", "Cebola roxa", "Molho"],
    peso: "150g", preco: 34, selo: "Campeão de vendas", imagem: img("ed-salada"),
  },
  {
    id: "ed-bacon", nome: "ED Bacon", chamada: "Bacon em tiras crocante!",
    descricao: "Pão brioche, blend de 150g, queijo cheddar, cebola caramelizada, bacon em tiras crocante e molho.",
    ingredientes: ["Pão brioche", "Blend de 150g", "Queijo cheddar", "Cebola caramelizada", "Bacon em tiras crocante", "Molho"],
    peso: "150g", preco: 36, imagem: img("ed-bacon"),
  },
  {
    id: "ed-camarao", nome: "ED Camarão",
    descricao: "Pão brioche, blend de 150g, queijo mussarela, requeijão cremoso, camarão, alho frito e cebolinha.",
    ingredientes: ["Pão brioche", "Blend de 150g", "Queijo mussarela", "Requeijão cremoso", "Camarão", "Alho frito", "Cebolinha"],
    peso: "150g", preco: 45, selo: "Edição especial", imagem: img("ed-camarao-aberto"),
  },
  {
    id: "edzinho", nome: "Edzinho",
    descricao: "Pão brioche, blend de 150g, queijo cheddar e cebola caramelizada.",
    ingredientes: ["Pão brioche", "Blend de 150g", "Queijo cheddar", "Cebola caramelizada"],
    peso: "150g", preco: 30, selo: "Mais pedido", imagem: img("edzinho"),
  },
  {
    id: "ed-crispy", nome: "ED Crispy", chamada: "Cebola feita na casa!",
    descricao: "Pão brioche, blend de 150g, queijo mussarela, geleia de pimenta e cebola crispy.",
    ingredientes: ["Pão brioche", "Blend de 150g", "Queijo mussarela", "Geleia de pimenta", "Cebola crispy"],
    peso: "150g", preco: 36, imagem: img("ed-crispy"),
  },
  {
    id: "ed-cheddar", nome: "ED Cheddar",
    descricao: "Pão brioche, blend de 150g, queijo cheddar cremoso, cebola caramelizada e bacon triturado.",
    ingredientes: ["Pão brioche", "Blend de 150g", "Queijo cheddar cremoso", "Cebola caramelizada", "Bacon triturado"],
    peso: "150g", preco: 36, imagem: img("ed-cheddar"),
  },
  {
    id: "ed-sertanejo", nome: "ED Sertanejo", chamada: "Quem ama carne de sol e queijo coalho!",
    descricao: "Pão brioche, blend de 150g, queijo coalho, carne de sol desfiada e cream cheese.",
    ingredientes: ["Pão brioche", "Blend de 150g", "Queijo coalho", "Carne de sol desfiada", "Cream cheese"],
    peso: "150g", preco: 40, selo: "Mais pedido", imagem: img("ed-sertanejo"),
  },
];

const combo = (id: string, burger: string, peso: string, preco: number, selo?: Selo): Produto => ({
  id: `combo-${id}`, nome: `Combo ${burger}`,
  descricao: `${burger}, batata frita e bebida.`,
  ingredientes: [burger, "Batata frita", "Bebida"],
  peso, preco, aPartirDe: true, selo, imagem: img(`combo-${id}`),
});

export const combosSmash: Produto[] = [
  combo("smash-pcq", "Smash PCQ", "75g", 44),
  combo("smash-acebolado", "Smash Acebolado", "75g", 48),
  combo("smash-classico", "Smash Clássico", "75g", 48),
  combo("smash-bacon", "Smash Bacon", "75g", 50),
];

export const combosBurger: Produto[] = [
  combo("edzinho", "Edzinho", "150g", 52, "Mais pedido"),
  combo("ed-salada", "ED Salada", "150g", 56, "Mais pedido"),
  combo("ed-bacon", "ED Bacon", "150g", 58),
  combo("ed-crispy", "ED Crispy", "150g", 58),
  combo("ed-cheddar", "ED Cheddar", "150g", 58),
  combo("ed-sertanejo", "ED Sertanejo", "150g", 62, "Mais pedido"),
];

export const combosDividir: Produto[] = [
  {
    id: "combo-casal", nome: "Combo Casal", chamada: "2 PCQ + 1 batata + 2 bebidas",
    descricao: "2 smash PCQ (pão, blend de 75g e queijo cheddar), 1 batata tradicional, 2 bebidas e 2 molhos da casa.",
    ingredientes: ["2 Smash PCQ", "1 batata tradicional", "2 bebidas", "2 molhos da casa"],
    peso: "2 × 75g", preco: 69, aPartirDe: true, soDelivery: true, imagem: img("combo-casal"),
  },
  {
    id: "combo-amigos", nome: "Combo Amigos", chamada: "3 PCQ + 1 batata + 3 bebidas",
    descricao: "3 smash PCQ (pão, blend de 75g e queijo cheddar), 1 batata tradicional, 3 bebidas e 3 molhos da casa.",
    ingredientes: ["3 Smash PCQ", "1 batata tradicional", "3 bebidas", "3 molhos da casa"],
    peso: "3 × 75g", preco: 89, aPartirDe: true, soDelivery: true, imagem: img("combo-amigos"),
  },
];

export const acompanhamentos: Produto[] = [
  {
    id: "batata-tradicional", nome: "Batata Tradicional",
    descricao: "Batatinha fininha extra crocante com sal e temperada com tempero rub da casa.",
    ingredientes: ["Batata fininha extra crocante", "Sal", "Tempero rub da casa"],
    preco: 15, selo: "Mais pedido", imagem: img("batata-tradicional"),
  },
  {
    id: "batata-cheddar-bacon", nome: "Batata Cheddar e Bacon",
    descricao: "Batatinha fininha extra crocante com sal e temperada com tempero rub da casa mais cheddar e bacon triturado.",
    ingredientes: ["Batata fininha extra crocante", "Sal", "Tempero rub da casa", "Cheddar", "Bacon triturado"],
    preco: 20, selo: "Recomendado", imagem: img("batata-cheddar-bacon"),
  },
  {
    id: "almofada-gouda", nome: "Almofada de Queijo Gouda", chamada: "Combinação Romeu e Julieta",
    descricao: "8 almofadas de queijo gouda + 1 porção de goiabada fazendo a famosa combinação Romeu e Julieta!",
    ingredientes: ["8 almofadas de queijo gouda", "1 porção de goiabada"],
    preco: 25, imagem: img("almofada-gouda"),
  },
  {
    id: "molho-ed", nome: "Molho Especial do ED",
    descricao: "Uma receita de molho criada para deixar cada mordida ainda mais saborosa.",
    ingredientes: ["Molho especial da casa"],
    preco: 3, imagem: img("molho-ed"),
  },
];

const bebida = (id: string, nome: string, preco: number, volume?: string): Produto => ({
  id, nome, descricao: volume ? `Lata ${volume}` : "Garrafa", ingredientes: [], preco, imagem: img(id),
});

export const bebidas: Produto[] = [
  bebida("coca-cola", "Coca-Cola", 9, "350ml"),
  bebida("coca-cola-zero", "Coca-Cola Zero", 9, "350ml"),
  bebida("sprite", "Sprite", 9, "350ml"),
  bebida("sprite-zero", "Sprite Zero", 9, "350ml"),
  bebida("fanta-uva", "Fanta Uva", 9, "350ml"),
  bebida("fanta-laranja", "Fanta Laranja", 9, "350ml"),
  bebida("agua-sem-gas", "Água sem gás", 5),
  bebida("agua-com-gas", "Água com gás", 6),
];

export const categorias: Categoria[] = [
  { id: "smash", nome: "Smash 75g", curto: "Smash 75g", nota: "Blend de 75g prensadinho na chapa.", produtos: smash },
  { id: "burgers", nome: "Burgers 150g", curto: "Burgers 150g", nota: "Blend de 150g no pão brioche.", produtos: burgers },
  { id: "combos-smash", nome: "Combos Smash 75g", curto: "Combos Smash", nota: "Smash, batata frita e bebida.", produtos: combosSmash },
  { id: "combos-burger", nome: "Combos Burger 150g", curto: "Combos Burger", nota: "Burger de 150g, batata frita e bebida.", produtos: combosBurger },
  { id: "para-dividir", nome: "Combos para dividir", curto: "Para dividir", nota: "Só no delivery.", produtos: combosDividir },
  { id: "acompanhamentos", nome: "Acompanhamentos", curto: "Acompanhamentos", nota: "Para beliscar antes, durante e depois.", produtos: acompanhamentos },
  { id: "bebidas", nome: "Bebidas", curto: "Bebidas", nota: "Refrigerante em lata de 350ml e água.", produtos: bebidas },
];

export const destaques = burgers.slice(0, 3);

export const precoBR = (v: number) => v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/**
 * Código de cada item na plataforma de pedidos: o botão abre direto nele.
 * Se um item for recadastrado lá, o código muda: abra o produto na plataforma e
 * copie o número de "?id=". Sem código aqui, o botão leva à página geral.
 */
const codigos: Record<string, number> = {
  "smash-pcq": 1512677, "smash-acebolado": 1512712, "smash-classico": 1512736, "smash-bacon": 1512721,
  "ed-salada": 2685888, "ed-bacon": 2685891, "ed-camarao": 5474040, "edzinho": 2685885, "ed-crispy": 2685894, "ed-cheddar": 2685904, "ed-sertanejo": 2685906,
  "combo-smash-pcq": 2226554, "combo-smash-acebolado": 2226557, "combo-smash-classico": 2226559, "combo-smash-bacon": 2226565,
  "combo-edzinho": 1948910, "combo-ed-salada": 1948897, "combo-ed-bacon": 1948722, "combo-ed-crispy": 1949334, "combo-ed-cheddar": 1948942, "combo-ed-sertanejo": 1948370,
  "combo-casal": 3734301, "combo-amigos": 3740607,
  "batata-tradicional": 1512885, "batata-cheddar-bacon": 1512888, "almofada-gouda": 1512899, "molho-ed": 5840779,
  "coca-cola": 5355615, "coca-cola-zero": 5355617, "sprite": 5355621, "sprite-zero": 5355640, "fanta-uva": 5355619, "fanta-laranja": 5355630, "agua-sem-gas": 1512923, "agua-com-gas": 1512925,
};

export const linkDoPedido = (item?: string) => (item && codigos[item] ? `${site.pedidos}?id=${codigos[item]}#produto` : site.pedidos);
