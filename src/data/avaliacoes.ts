/**
 * Avaliações reais do Google, enviadas pela casa em dezembro de 2026.
 * `texto` é trecho copiado como o cliente escreveu; "[…]" marca onde há mais.
 * Ao atualizar, confira a nota e o total em google.com/maps.
 */
export const google = { nota: "4,9", total: 848 } as const;

export type Avaliacao = { nome: string; tipo?: string; texto: string; /** Parte do texto que ganha marca-texto. */ marca: string };

export const avaliacoes: Avaliacao[] = [
  { nome: "Mariana Sampaio", tipo: "No local", texto: "perfeito, sem defeitos! melhor hambúrguer de Natal, ambiente agradável e atendimento maravilhoso.\u00a0[…]", marca: "melhor hambúrguer de Natal" },
  { nome: "Galdino Alves", tipo: "No local", texto: "Impecável. Você começa comendo com os olhos, porque são lanches bonitos. Mas além disso são muito gostosos, tudo combinando, nenhuma forçação. Voltarei.\u00a0[…]", marca: "Você começa comendo com os olhos" },
  { nome: "Krisia Portela", tipo: "Entrega", texto: "O combo é simplesmente perfeito, molho incrível, batata com tempero dos deuses\u00a0[…]", marca: "batata com tempero dos deuses" },
  { nome: "Viviane Moura", texto: "[…] Uma semana depois e já pedi o combo do siga blend de novo, dessa vez para viagem, e chegou tudo quentinho e delicioso. Recomendo!\u00a0[…]", marca: "chegou tudo quentinho e delicioso" },
  { nome: "Nathalia Librelotto Machado", tipo: "No local", texto: "Viemos de ponta negra para comer no Ed Burguer mais de uma vez. Hambúrguer gostoso, carne ao ponto e tudo muito gostoso.\u00a0[…]", marca: "mais de uma vez" },
  { nome: "Malu Fonseca", tipo: "No local", texto: "Gostei da experiência! A comida era boa e o atendimento bem organizado.\u00a0[…]", marca: "Gostei da experiência!" },
];
