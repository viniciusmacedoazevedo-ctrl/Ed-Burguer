# Ed Burger: site oficial

Vitrine e cardápio da Ed Burger, hamburgueria artesanal em Natal/RN. Os pedidos saem sempre para https://edburger.com.br/edburger; o site não tem carrinho nem pagamento.

Next.js, React, TypeScript, Tailwind CSS, Motion (Framer Motion), MapLibre e Lucide.

## Rodar

```bash
npm install
npm run dev
```

Para publicar: `npm run build` e `npm start`. Defina `NEXT_PUBLIC_SITE_URL` com o domínio final (sitemap, Open Graph e dados estruturados usam esse valor).

Com o site no ar em `localhost:3000`, `npm run test:site` confere links, âncoras, imagens, os 35 preços e o destino de todos os botões de pedido.

## Antes de publicar

- **Horário:** publicado como todos os dias, das 15h às 23h (`horarioConfirmado`, em `src/data/site.ts`). O texto "Sobre" da plataforma de pedidos ainda diz terça a domingo, 18h às 23h, e vale corrigir.
- **Endereço:** o site usa Rua Jundiaí, 432, igual ao cadastro da plataforma de pedidos. O texto "Sobre" de lá ainda diz 438 e vale corrigir.

## Onde mexer

| O quê | Arquivo |
| --- | --- |
| Preços, descrições, produtos | `src/data/cardapio.ts` |
| Contatos, endereço, horário, links | `src/data/site.ts` |
| Cores, fontes, formas | `src/app/globals.css` |
| Falas e conversa do Ed | `src/components/mascote/EdConversa.tsx` |
| Desenho e gestos do Ed | `src/components/mascote/ChefEd.tsx` e `Rosto.tsx` |
| Avaliações do Google | `src/data/avaliacoes.ts` |
| Stories do celular na seção do Instagram | `src/data/instagram.ts` |
| Código de cada produto na plataforma de pedidos | `codigos`, no fim de `src/data/cardapio.ts` |
| Cardápio em abas da página inicial | `src/components/home/CardapioHome.tsx` |
| Seção ED Salada, ED Bacon e ED Camarão | `src/components/home/Trio.tsx` |
| Cores e trajeto do mapa | `src/lib/mapa.ts` |
| Fotos | `public/images` |
| Mascote, chef, padrão da embalagem | `public/marca` |

## Mapa

O mapa usa dados do OpenStreetMap servidos pelo OpenFreeMap, sem chave nem cadastro. Se ele não carregar, entra o mapa incorporado do Google. "Como chegar" abre a rota no Google Maps.

## Fotos

Os burgers são as fotos reais do cardápio (700 x 700 px), recortadas, ampliadas e retocadas em luz e cor. Os cenários foram modelados e renderizados em 3D, e o burger real entra por cima; nenhum ingrediente foi acrescentado. No ED Camarão, a tampa do pão encostada ao lado vem da foto de outro burger da casa, porque na foto original ela aparece cortada.

Ao trocar uma foto, prefira um nome de arquivo novo: o Next.js e o navegador guardam a antiga em cache.

- `public/images/campanha`: cenas prontas, em versão larga (`-l`) e de celular (`-p`). Nas do trio, o burger é uma camada à parte, posicionada por `src/data/cenas.json`.
- `public/images/destaques`: recortes grandes, com fundo transparente.
- `public/images/produtos`: recortes e fotos do cardápio.

Depois de adicionar o arquivo, atualize o nome em `src/data/cardapio.ts` ou no componente que o usa.
