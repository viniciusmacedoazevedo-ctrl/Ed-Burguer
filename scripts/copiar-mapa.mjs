/** O MapLibre roda parte do trabalho em um worker, que precisa ser servido como arquivo. */
import { copyFileSync, mkdirSync } from "node:fs";

const origem = new URL("../node_modules/maplibre-gl/dist/", import.meta.url);
const destino = new URL("../public/mapa/", import.meta.url);
mkdirSync(destino, { recursive: true });
for (const f of ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs"]) copyFileSync(new URL(f, origem), new URL(f, destino));
