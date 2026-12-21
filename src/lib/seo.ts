import { categorias } from "@/data/cardapio";
import { horario, site, urlDoSite } from "@/data/site";

/** JSON-LD do restaurante. O horário só entra depois de confirmado em data/site.ts. */
export function dadosEstruturados() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.nome,
    description: "Hamburgueria artesanal em Natal, Rio Grande do Norte.",
    servesCuisine: "Hambúrguer artesanal",
    url: urlDoSite,
    image: `${urlDoSite}/opengraph-image.jpg`,
    telephone: site.whatsapp.e164,
    currenciesAccepted: "BRL",
    paymentAccepted: site.pagamento.join(", "),
    sameAs: [site.instagram.url],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.endereco.rua}, ${site.endereco.bairro}`,
      addressLocality: site.endereco.cidade,
      addressRegion: site.endereco.uf,
      addressCountry: "BR",
    },
    potentialAction: { "@type": "OrderAction", target: site.pedidos },
    ...(horario && {
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: horario.dias, opens: horario.abre, closes: horario.fecha },
    }),
    hasMenu: {
      "@type": "Menu",
      url: `${urlDoSite}/cardapio`,
      hasMenuSection: categorias.map((c) => ({
        "@type": "MenuSection",
        name: c.nome,
        hasMenuItem: c.produtos.map((p) => ({
          "@type": "MenuItem",
          name: p.nome,
          description: p.descricao,
          offers: { "@type": "Offer", price: p.preco.toFixed(2), priceCurrency: "BRL" },
        })),
      })),
    },
  };
}
