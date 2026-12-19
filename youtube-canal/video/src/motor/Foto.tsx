import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Sfx, Texto } from "./Piezas";
import { ALTO, ANCHO, clamp, semilla } from "./tema";
import { TextoDef, resolver, useEscena } from "./tipos";

/** Párpados que se abren (plano de «te despiertas»): empieza medio cerrado, se abre y parpadea una vez. */
const Parpados: React.FC = () => {
  const f = useCurrentFrame();
  const abre = interpolate(f, [0, 16], [0.55, 0], clamp);
  const parpadeo = f >= 30 && f < 38 ? Math.sin(((f - 30) / 8) * Math.PI) * 0.9 : 0;
  const c = Math.max(abre, parpadeo);
  if (c <= 0.001) return null;
  const alto = (ALTO / 2) * c;
  const borde = { position: "absolute" as const, left: -60, width: ANCHO + 120, background: "#000", filter: "blur(18px)" };
  return (
    <>
      <div style={{ ...borde, top: -40, height: alto + 40, borderBottomLeftRadius: "50% 30%", borderBottomRightRadius: "50% 30%" }} />
      <div style={{ ...borde, bottom: -40, height: alto + 40, borderTopLeftRadius: "50% 30%", borderTopRightRadius: "50% 30%" }} />
    </>
  );
};


/** Partículas sobre la foto: ceniza que cae, piedras pómez o brasas. Deterministas (mismo resultado en cada render). */
const Particulas: React.FC<{ tipo: string }> = ({ tipo }) => {
  const f = useCurrentFrame();
  const n = tipo === "piedras" ? 70 : tipo === "brasas" ? 60 : 110;
  return (
    <svg style={{ position: "absolute", left: 0, top: 0 }} width={ANCHO} height={ALTO}>
      {Array.from({ length: n }).map((_, k) => {
        const r0 = semilla(`${tipo}r${k}`), r1 = semilla(`${tipo}x${k}`), r2 = semilla(`${tipo}y${k}`), r3 = semilla(`${tipo}v${k}`);
        const cerca = r0 > 0.8;
        const vel = tipo === "piedras" ? 14 + r3 * 16 : tipo === "brasas" ? -(3 + r3 * 5) : 3 + r3 * 5;
        const tam = tipo === "piedras" ? (cerca ? 14 + r0 * 12 : 5 + r0 * 7) : tipo === "brasas" ? 3 + r0 * 5 : (cerca ? 7 + r0 * 6 : 2 + r0 * 4);
        const y = (((r2 * (ALTO + 200) + f * vel) % (ALTO + 200)) + (ALTO + 200)) % (ALTO + 200) - 100;
        const x = (r1 * (ANCHO + 200) - 100 + Math.sin(f * 0.04 + k) * 30 + f * (tipo === "piedras" ? 3 : 1.2)) % (ANCHO + 200);
        const color = tipo === "brasas" ? (k % 3 ? "#FF8A2A" : "#FFD166") : tipo === "piedras" ? (k % 2 ? "#8E8A84" : "#B9B4AA") : "#CFCAC2";
        return tipo === "piedras"
          ? <ellipse key={k} cx={x} cy={y} rx={tam} ry={tam * 0.8} fill={color} opacity={cerca ? 0.95 : 0.7} stroke="#4A463F" strokeWidth={cerca ? 2 : 0} style={{ filter: cerca ? "blur(1.5px)" : undefined }} />
          : <circle key={k} cx={x} cy={y} r={tam} fill={color} opacity={tipo === "brasas" ? 0.55 + 0.45 * Math.abs(Math.sin(f * 0.3 + k)) : cerca ? 0.75 : 0.55}
              style={{ filter: cerca || tipo === "brasas" ? "blur(2px)" : undefined }} />;
      })}
    </svg>
  );
};

/** Plano con una foto a pantalla completa, como en los vídeos «POV»: cámara en mano, movimiento lento, viñeta y sonido ambiente. */
export const Foto: React.FC = () => {
  const f = useCurrentFrame();
  const { def, t } = useEscena();
  const p = interpolate(f, [0, t.duracion], [0, 1], clamp);
  const mov: string = def.movimiento ?? "acercar";
  let s = 1.04, x = 0, y = 0;
  if (mov === "acercar") s = 1.02 + 0.09 * p;
  else if (mov === "alejar") s = 1.11 - 0.09 * p;
  else if (mov === "izquierda") { s = 1.08; x = 36 - 72 * p; }
  else if (mov === "derecha") { s = 1.08; x = -36 + 72 * p; }
  else if (mov === "arriba") { s = 1.08; y = 60 - 120 * p; }
  else if (mov === "abajo") { s = 1.08; y = -60 + 120 * p; }
  const fuerza: number = def.temblor ?? 1;
  // Cámara en mano: suma de senos lentos; en los «golpes» del plano, sacudida fuerte.
  let tx = (Math.sin(f * 0.13) * 7 + Math.sin(f * 0.37 + 1) * 3) * fuerza;
  let ty = (Math.cos(f * 0.11) * 6 + Math.sin(f * 0.29 + 2) * 3) * fuerza;
  for (const g of (def.sacudidas ?? []) as string[]) {
    const k = f - resolver(t, g);
    if (k >= 0 && k < 24) { const a = 1 - k / 24; tx += Math.sin(k * 2.3) * 26 * a; ty += Math.cos(k * 1.9) * 22 * a; }
  }
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={staticFile(def.foto)} style={{ position: "absolute", left: 0, top: 0, width: ANCHO, height: ALTO, objectFit: "cover",
        transform: `translate(${x + tx}px, ${y + ty}px) scale(${s})`, filter: def.filtro ?? "contrast(1.08) saturate(1.05)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.6) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 56%, rgba(0,0,0,0.5) 100%)" }} />
      {((def.particulas ?? []) as string[]).map((tp) => <Particulas key={tp} tipo={tp} />)}
      {def.despertar && <Parpados />}
      {(def.textos ?? []).map((tx: TextoDef, k: number) => <Texto key={`t${k}`} def={tx} />)}
      {((def.sonidos ?? []) as { src: string; en?: string; vol?: number }[]).map((so, k) => (
        <Sfx key={`s${k}`} src={so.src} en={so.en ? resolver(t, so.en) : 0} vol={so.vol ?? 0.5} />
      ))}
    </AbsoluteFill>
  );
};
