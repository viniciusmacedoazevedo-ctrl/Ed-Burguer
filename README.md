# Ed Burger: site oficial

Vitrine e cardápio da Ed Burger, hamburgueria artesanal em Natal/RN. Os pedidos saem sempre para https://edburger.com.br/edburger; o site não tem carrinho nem pagamento.

Next.js, React, TypeScript, Tailwind CSS, Motion (Framer Motion) e Lucide.

## Rodar

```bash
npm install
npm run dev
```

Para publicar: `npm run build` e `npm start`. Defina `NEXT_PUBLIC_SITE_URL` com o domínio final (sitemap, Open Graph e dados estruturados usam esse valor).

Com o site no ar em `localhost:3000`, `npm run test:site` confere links, âncoras, imagens, os 35 preços e o destino de todos os botões de pedido.

## Antes de publicar

- **Horário:** os materiais se contradizem (todos os dias, 15h às 23h; ou terça a domingo, 18h às 23h). Escolha em `horarioConfirmado`, em `src/data/site.ts`. Enquanto for `null`, o site não mostra horário.
- **Endereço:** o site usa Rua Jundiaí, 432, igual ao cadastro da plataforma de pedidos. O texto "Sobre" de lá ainda diz 438 e vale corrigir.

## Onde mexer

| O quê | Arquivo |
| --- | --- |
| Preços, descrições, produtos | `src/data/cardapio.ts` |
| Contatos, endereço, horário, links | `src/data/site.ts` |
| Cores, fontes, formas | `src/app/globals.css` |
| Falas do Chef Ed | `src/components/mascote/ChefGuia.tsx` |
| Fotos | `public/images` |
| Mascote, chef, padrão da embalagem | `public/marca` |

## Fotos

São as fotos oficiais do cardápio na plataforma de pedidos (700 x 700 px), recortadas por software. As usadas em tamanho grande, em `public/images/destaques`, foram ampliadas para 1400 px. No recorte do ED Camarão, uma cebolinha solta na frente do pão foi removida. Para trocar uma foto, substitua o arquivo mantendo o nome.
