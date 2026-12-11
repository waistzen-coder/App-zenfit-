import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import { ANCHO, C, FUENTE_TEXTO, Y_SUBTITULOS } from "./tema";
import { Palabra, Timeline } from "./tipos";

interface Bloque { palabras: Palabra[]; desde: number; hasta: number }

/** Agrupa las palabras de cada frase en bloques cortos (máx. 3 palabras o 16 letras). */
const bloques = (tl: Timeline): Bloque[] => {
  const res: Bloque[] = [];
  for (const esc of tl.escenas) {
    for (const lin of esc.lineas) {
      let actual: Palabra[] = [];
      const cerrar = () => {
        if (actual.length) res.push({ palabras: actual, desde: actual[0].i, hasta: actual[actual.length - 1].f });
        actual = [];
      };
      for (const p of lin.palabras) {
        const largo = [...actual, p].map((w) => w.t).join(" ").length;
        if (actual.length && (actual.length >= 3 || largo > 16)) cerrar();
        actual.push(p);
        if (/[.,;:!?…»]$/.test(p.t)) cerrar();
      }
      cerrar();
    }
  }
  // Cada bloque dura hasta que empieza el siguiente (si están cerca), sin huecos que parpadeen.
  for (let k = 0; k < res.length - 1; k++) {
    const hueco = res[k + 1].desde - res[k].hasta;
    res[k].hasta = hueco < 12 ? res[k + 1].desde : res[k].hasta + 6;
  }
  return res;
};

const limpiar = (t: string) => t.replace(/[«»"]/g, "");

export const Subtitulos: React.FC<{ tl: Timeline }> = ({ tl }) => {
  const f = useCurrentFrame();
  const lista = useMemo(() => bloques(tl), [tl]);
  const b = lista.find((x) => f >= x.desde && f < x.hasta);
  if (!b) return null;
  const local = f - b.desde;
  const pop = local < 5 ? 0.78 + (local / 5) * 0.22 + Math.sin((local / 5) * Math.PI) * 0.08 : 1;
  return (
    <div style={{ position: "absolute", left: 60, width: ANCHO - 120, top: Y_SUBTITULOS, transform: `translateY(-50%) scale(${pop})`,
      display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 52px", textAlign: "center" }}>
      {b.palabras.map((p, k) => {
        const activa = f >= p.i && f < (b.palabras[k + 1]?.i ?? b.hasta);
        return (
          <span key={k} style={{ fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 84, lineHeight: 1.12, textTransform: "uppercase",
            color: activa ? C.amarilloSub : "#fff", WebkitTextStroke: `14px ${C.tinta}`, paintOrder: "stroke fill",
            transform: `scale(${activa ? 1.06 : 1})`, display: "inline-block", textShadow: "0 8px 0 rgba(0,0,0,0.25)" }}>
            {limpiar(p.t)}
          </span>
        );
      })}
    </div>
  );
};
