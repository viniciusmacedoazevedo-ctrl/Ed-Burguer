/**
 * Confere o site no ar: links, imagens, preços e destino dos pedidos.
 * Uso: npm run build && npm start, e em outro terminal: npm run test:site
 */
const base = process.argv[2] ?? "http://localhost:3000";
const PEDIDOS = "https://edburger.com.br/edburger";
const rotas = ["/", "/cardapio", "/combos"];
const externosPermitidos = [PEDIDOS, "https://www.instagram.com/edburgerof/", "https://wa.me/5584996526189", "https://www.google.com/maps/dir/", "https://www.google.com/maps/search/"];

/** Tabela de preços do briefing, escrita à parte dos dados do site de propósito. */
const precos = {
  "Smash PCQ": 22, "Smash Acebolado": 26, "Smash Clássico": 26, "Smash Bacon": 28,
  "Edzinho": 30, "ED Salada": 34, "ED Bacon": 36, "ED Camarão": 45, "ED Crispy": 36, "ED Cheddar": 36, "ED Sertanejo": 40,
  "Combo Smash PCQ": 44, "Combo Smash Acebolado": 48, "Combo Smash Clássico": 48, "Combo Smash Bacon": 50,
  "Combo Edzinho": 52, "Combo ED Salada": 56, "Combo ED Bacon": 58, "Combo ED Crispy": 58, "Combo ED Cheddar": 58, "Combo ED Sertanejo": 62,
  "Combo Casal": 69, "Combo Amigos": 89,
  "Batata Tradicional": 15, "Batata Cheddar e Bacon": 20, "Almofada de Queijo Gouda": 25, "Molho Especial do ED": 3,
  "Coca-Cola": 9, "Coca-Cola Zero": 9, "Sprite": 9, "Sprite Zero": 9, "Fanta Uva": 9, "Fanta Laranja": 9, "Água sem gás": 5, "Água com gás": 6,
};

const erros = [];
const checar = (ok, msg) => { if (!ok) erros.push(msg); };
const limpar = (h) => h.replace(/<!--.*?-->/gs, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

const paginas = Object.fromEntries(await Promise.all(rotas.map(async (r) => {
  const res = await fetch(base + r);
  checar(res.ok, `${r} respondeu ${res.status}`);
  return [r, await res.text()];
})));

const internos = new Set();
const imagens = new Set();
let pedidos = 0;

for (const [rota, html] of Object.entries(paginas)) {
  checar((html.match(/<h1[\s>]/g) ?? []).length === 1, `${rota} deveria ter um h1`);
  checar(/<title>[^<]+<\/title>/.test(html) && /name="description"/.test(html), `${rota} sem título ou descrição`);
  for (const [, atributos, dentro] of html.matchAll(/<a\s([^>]*)>(.*?)<\/a>/gs)) {
    const href = (atributos.match(/href="([^"]*)"/)?.[1] ?? "").replaceAll("&amp;", "&");
    const texto = limpar(dentro);
    if (/^(PEÇA AGORA|PEDIR)/.test(texto)) {
      pedidos++;
      checar(href === PEDIDOS || /^\?id=\d+#produto$/.test(href.slice(PEDIDOS.length)) && href.startsWith(PEDIDOS), `${rota}: "${texto}" aponta para ${href}`);
      checar(/target="_blank"/.test(atributos) && /noopener/.test(atributos), `${rota}: "${texto}" sem target/rel`);
    }
    if (href.startsWith("http")) checar(externosPermitidos.some((e) => href.startsWith(e)), `${rota}: link externo inesperado ${href}`);
    else internos.add(href.startsWith("#") ? rota + href : href);
  }
  for (const [, src] of html.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)) imagens.add(src.replaceAll("&amp;", "&"));
}

for (const href of internos) {
  const [caminho, ancora] = href.split("#");
  const res = await fetch(base + (caminho || "/"));
  checar(res.ok, `link quebrado: ${href}`);
  if (ancora) checar((await res.text()).includes(`id="${ancora}"`), `âncora inexistente: ${href}`);
}
for (const src of imagens) {
  const res = await fetch(base + src);
  checar(res.ok && (res.headers.get("content-type") ?? "").startsWith("image/"), `imagem com problema: ${src}`);
}

const cardapio = new Map([...paginas["/cardapio"].matchAll(/<article.*?<\/article>/gs)].map(([a]) => {
  const nome = limpar(a.match(/<h3[^>]*>(.*?)<\/h3>/s)[1]);
  return [nome, limpar(a).match(/R\$\s*([\d.]+,\d{2})/)?.[1]];
}));
for (const [nome, valor] of Object.entries(precos)) {
  const esperado = `${valor},00`;
  checar(cardapio.get(nome) === esperado, `${nome}: esperado ${esperado}, no site ${cardapio.get(nome)}`);
}
checar(cardapio.size === Object.keys(precos).length, `cardápio com ${cardapio.size} itens, esperado ${Object.keys(precos).length}`);

console.log(`${rotas.length} páginas, ${internos.size} links internos, ${imagens.size} imagens, ${pedidos} botões de pedido, ${cardapio.size} preços.`);
if (erros.length) { console.error(`${erros.length} problema(s):\n- ${erros.join("\n- ")}`); process.exit(1); }
console.log("Tudo certo.");
