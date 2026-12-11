import { continueRender, delayRender, staticFile } from "remotion";

/**
 * Fuentes guardadas dentro del proyecto (public/fuentes) para que el render no
 * dependa de internet. Luckiest Guy: Apache 2.0 · Montserrat: SIL OFL.
 */
const FUENTES: { familia: string; archivo: string; peso: string; rango?: string }[] = [
  { familia: "Luckiest Guy", archivo: "luckiest-latin.woff2", peso: "400" },
  { familia: "Luckiest Guy", archivo: "luckiest-latin-ext.woff2", peso: "400", rango: "U+0100-02BA, U+1E00-1EFF, U+2020, U+20A0-20C4, U+2113" },
  { familia: "Montserrat", archivo: "montserrat-latin.woff2", peso: "100 900" },
  { familia: "Montserrat", archivo: "montserrat-latin-ext.woff2", peso: "100 900", rango: "U+0100-02BA, U+1E00-1EFF, U+2020, U+20A0-20C4, U+2113" },
];

if (typeof document !== "undefined") {
  const espera = delayRender("Cargando fuentes");
  Promise.all(
    FUENTES.map((f) => {
      const ff = new FontFace(f.familia, `url('${staticFile(`fuentes/${f.archivo}`)}') format('woff2')`, {
        weight: f.peso, ...(f.rango ? { unicodeRange: f.rango } : {}),
      });
      return ff.load().then((cargada) => document.fonts.add(cargada));
    }),
  ).then(() => continueRender(espera)).catch((e) => { console.error(e); continueRender(espera); });
}

export const FUENTE_TITULO = "'Luckiest Guy', 'Arial Black', sans-serif";
export const FUENTE_TEXTO = "Montserrat, 'Arial Black', sans-serif";

export const FPS = 30;
export const ANCHO = 1080;
export const ALTO = 1920;

/** Línea del suelo donde pisan los personajes. */
export const SUELO = 1180;
/** Centro vertical de los subtítulos (por encima de la interfaz de TikTok / Reels). */
export const Y_SUBTITULOS = 1335;

export const C = {
  papel: "#F4ECDD",
  papelClaro: "#FFFBF2",
  tinta: "#1E1B18",
  rojo: "#C0322B",
  rojoOscuro: "#8E1F1A",
  oro: "#E2A92B",
  oroClaro: "#F7D774",
  gris: "#9A9183",
  grisClaro: "#CFC8BA",
  hierro: "#C7C3BA",
  madera: "#9B6A3C",
  maderaClara: "#C9975E",
  azul: "#3E6C9E",
  azulNoche: "#1D2440",
  verde: "#5E8C3A",
  piel: "#FFFDF7",
  amarilloSub: "#FFD43B",
  nieve: "#EAF1F6",
} as const;

/** Colores de fondo de las escenas: se alternan para que cada plano se sienta nuevo. */
export const TONOS = [
  { base: "#FFD978", suelo: "#F2B84B", rayos: "#FFEDB8" }, // sol
  { base: "#A7DBF5", suelo: "#78BFE4", rayos: "#DDF2FC" }, // cielo
  { base: "#FFBFA6", suelo: "#F39A7A", rayos: "#FFE3D8" }, // coral
  { base: "#B4E8C8", suelo: "#83D0A3", rayos: "#E2F7EA" }, // menta
  { base: "#D9CBF5", suelo: "#B9A5EA", rayos: "#F0EAFC" }, // lila
] as const;

export const COLOR_NOMBRE: Record<string, string> = {
  rojo: C.rojo,
  oro: C.oro,
  tinta: C.tinta,
  gris: C.gris,
  azul: C.azul,
  verde: C.verde,
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Número pseudoaleatorio estable a partir de una cadena (para variar sin parpadeos). */
export const semilla = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 10000) / 10000;
};
