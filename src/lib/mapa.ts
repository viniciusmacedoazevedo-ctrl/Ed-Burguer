import type { StyleSpecification } from "maplibre-gl";

/** Traçado da Rua Jundiaí, da Av. Hermes da Fonseca até o 432 (OpenStreetMap). */
const rua: [number, number][] = [
  [-35.1964, -5.78935], [-35.19709, -5.79117], [-35.19836, -5.7907], [-35.19934, -5.7903], [-35.20044, -5.78988], [-35.20077, -5.78975], [-35.20173, -5.78938], [-35.20199, -5.78928], [-35.20246, -5.7891],
];

/** O pedaço do caminho já percorrido, de 0 a 1. */
export function caminho(p: number) {
  const trechos = rua.slice(1).map((b, i) => Math.hypot(b[0] - rua[i][0], b[1] - rua[i][1]));
  let resta = trechos.reduce((a, b) => a + b, 0) * p;
  const pontos: [number, number][] = [rua[0]];
  for (let i = 0; i < trechos.length && resta > 0; i++) {
    const f = Math.min(1, resta / trechos[i]);
    pontos.push([rua[i][0] + (rua[i + 1][0] - rua[i][0]) * f, rua[i][1] + (rua[i + 1][1] - rua[i][1]) * f]);
    resta -= trechos[i];
  }
  if (pontos.length < 2) pontos.push(rua[0]);
  return { type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates: pontos } };
}

const rotulo = ["coalesce", ["get", "name:pt"], ["get", "name"]] as unknown as string;
const via = (classes: string[]) => ["match", ["get", "class"], classes, true, false] as never;

/** Mapa nas cores da casa, sobre dados abertos servidos pelo OpenFreeMap. */
export const estiloMapa: StyleSpecification = {
  version: 8,
  glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
  sources: {
    base: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
    caminho: { type: "geojson", data: caminho(0) },
  },
  layers: [
    { id: "terra", type: "background", paint: { "background-color": "#2a2422" } },
    { id: "verde", type: "fill", source: "base", "source-layer": "landcover", filter: ["match", ["get", "class"], ["wood", "grass"], true, false], paint: { "fill-color": "#33352a" } },
    { id: "parque", type: "fill", source: "base", "source-layer": "park", paint: { "fill-color": "#353b2b" } },
    { id: "agua", type: "fill", source: "base", "source-layer": "water", paint: { "fill-color": "#0f3436" } },
    { id: "rio", type: "line", source: "base", "source-layer": "waterway", paint: { "line-color": "#0f3436", "line-width": 1.5 } },
    { id: "rua", type: "line", source: "base", "source-layer": "transportation", minzoom: 12.5, filter: via(["minor", "service"]), layout: { "line-cap": "round" }, paint: { "line-color": "#4b403b", "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 12.5, 0.4, 18, 16] } },
    { id: "avenida", type: "line", source: "base", "source-layer": "transportation", filter: via(["tertiary", "secondary"]), layout: { "line-cap": "round" }, paint: { "line-color": "#6a5047", "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 10, 0.5, 18, 24] } },
    { id: "principal", type: "line", source: "base", "source-layer": "transportation", filter: via(["primary", "trunk", "motorway"]), layout: { "line-cap": "round" }, paint: { "line-color": "#a4513a", "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 9, 0.8, 18, 28] } },
    { id: "caminho-brilho", type: "line", source: "caminho", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#f6b02c", "line-opacity": 0.35, "line-blur": 8, "line-width": ["interpolate", ["linear"], ["zoom"], 13, 10, 17, 34] } },
    { id: "caminho", type: "line", source: "caminho", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#f6b02c", "line-width": ["interpolate", ["linear"], ["zoom"], 13, 3, 17, 10] } },
    { id: "predios", type: "fill-extrusion", source: "base", "source-layer": "building", minzoom: 14.5, paint: { "fill-extrusion-color": "#5a4a44", "fill-extrusion-height": ["*", 0.6, ["coalesce", ["get", "render_height"], 6]], "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0], "fill-extrusion-opacity": 0.75 } },
    { id: "nome-rua", type: "symbol", source: "base", "source-layer": "transportation_name", minzoom: 14, layout: { "symbol-placement": "line", "text-field": rotulo, "text-font": ["Noto Sans Bold"], "text-size": ["interpolate", ["linear"], ["zoom"], 14, 11, 17, 15] }, paint: { "text-color": "#f3e9e2", "text-halo-color": "#2a2422", "text-halo-width": 1.6 } },
    { id: "bairro", type: "symbol", source: "base", "source-layer": "place", minzoom: 11.5, maxzoom: 16, filter: ["match", ["get", "class"], ["suburb", "neighbourhood", "quarter"], true, false], layout: { "text-field": rotulo, "text-font": ["Noto Sans Bold"], "text-size": 14, "text-transform": "uppercase", "text-letter-spacing": 0.12 }, paint: { "text-color": "#e9b9a4", "text-halo-color": "#2a2422", "text-halo-width": 1.5 } },
    { id: "cidade", type: "symbol", source: "base", "source-layer": "place", maxzoom: 12, filter: ["match", ["get", "class"], ["city", "town"], true, false], layout: { "text-field": rotulo, "text-font": ["Noto Sans Bold"], "text-size": ["match", ["get", "class"], "city", 22, 13] }, paint: { "text-color": "#fff", "text-halo-color": "#2a2422", "text-halo-width": 2 } },
  ],
};
