import React, { createContext, useContext } from "react";

// ---- Línea de tiempo (la escribe herramientas/voz.py) ----
export interface Palabra { t: string; i: number; f: number }
export interface LineaT { id: string; archivo: string; inicio: number; duracion: number; texto: string; palabras: Palabra[] }
export interface EscenaT { id: string; tipo: string; inicio: number; duracion: number; lineas: LineaT[] }
export interface Timeline { fps: number; reel: string; escenas: EscenaT[]; total: number }

// ---- Guion (lo escribes tú) ----
/** Cuándo pasa algo: una palabra del texto, o {palabra, linea, retraso, frame}. */
export type Momento = string | number | { palabra?: string; linea?: number; retraso?: number; frame?: number };

export interface CambioActor { en: Momento; pose?: string; expresion?: string; equipo?: string[] }
export interface ActorDef {
  id?: string;
  x?: number;
  escala?: number;
  pose?: string;
  expresion?: string;
  equipo?: string[];
  mirar?: "izq" | "der";
  entra?: Momento;
  andar?: boolean;
  cambios?: CambioActor[];
}
export interface TextoDef {
  texto: string; en?: Momento; x: number; y: number; estilo?: string; color?: string; retraso?: number; de?: string;
}
export interface PropDef {
  tipo: string; x: number; y: number; escala?: number; en?: Momento; anim?: string; retraso?: number;
  desde?: number; hasta?: number; texto?: string; frames?: number;
}
export interface EscenaDef {
  id: string;
  tipo: string;
  fondo?: string;
  lineas: { texto: string; voz?: string }[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [k: string]: any;
}
/** bucle: el final enlaza con el principio (la música no se apaga al acabar). */
export interface Guion { id: string; titulo: string; serie?: string; bucle?: boolean; musica?: string; volumenMusica?: number;
  /** Altura de los subtítulos (px) si la escena necesita dejar libre el centro. */ ySubtitulos?: number;
  /** Sin barra de progreso ni etiqueta de serie (plano secuencia en bucle). */ sinMarca?: boolean; escenas: EscenaDef[] }

// ---- Contexto de la escena que se está dibujando ----
export interface Ctx { def: EscenaDef; t: EscenaT; oscuro: boolean; indice: number }
export const EscenaCtx = createContext<Ctx | null>(null);
export const useEscena = () => {
  const c = useContext(EscenaCtx);
  if (!c) throw new Error("useEscena fuera de una escena");
  return c;
};

const normal = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ]/g, "");

/** Fotograma (relativo al inicio de la escena) en que ocurre un Momento. */
export const resolver = (t: EscenaT, m: Momento | undefined, extra = 0): number => {
  if (m === undefined) return extra;
  if (typeof m === "number") return m + extra;
  const o = typeof m === "string" ? { palabra: m } : m;
  if (o.frame !== undefined) return o.frame + (o.retraso ?? 0) + extra;
  if (o.palabra === undefined) {
    const lin = t.lineas[o.linea ?? 0];
    return (lin ? lin.inicio : 0) + (o.retraso ?? 0) + extra;
  }
  const buscada = normal(o.palabra);
  const lineas = o.linea !== undefined ? [t.lineas[o.linea]] : t.lineas;
  for (const lin of lineas) {
    for (const p of lin?.palabras ?? []) {
      if (normal(p.t).startsWith(buscada)) return p.i + (o.retraso ?? 0) + extra;
    }
  }
  throw new Error(`Escena "${t.id}": no encuentro la palabra "${o.palabra}" en su texto`);
};

export const useMomento = (m: Momento | undefined, extra = 0) => {
  const { t } = useEscena();
  return resolver(t, m, extra);
};

export type FC<P = object> = React.FC<P>;
