import React from "react";
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Icono } from "./Iconos";
import { Nico } from "./Nico";
import { ALTO, ANCHO, C, COLOR_NOMBRE, FUENTE_TEXTO, FUENTE_TITULO, SUELO, clamp } from "./tema";
import { ActorDef, Momento, PropDef, TextoDef, useEscena, useMomento } from "./tipos";

/** Efecto de sonido en un fotograma de la escena. */
export const Sfx: React.FC<{ src: string; en: number; vol?: number }> = ({ src, en, vol = 0.5 }) => (
  <Sequence from={Math.max(0, Math.round(en))} layout="none">
    <Audio src={staticFile(`sfx/${src}.wav`)} volume={vol} />
  </Sequence>
);

/** Muelle de aparición: 0 antes de `inicio`, sube con un pequeño rebote. */
export const useAparicion = (inicio: number, rigidez = 220, amortiguacion = 13) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - inicio, fps, config: { stiffness: rigidez, damping: amortiguacion } });
};

// ---------------------------------------------------------------- Textos
export const Texto: React.FC<{ def: TextoDef }> = ({ def }) => {
  const { oscuro } = useEscena();
  const inicio = useMomento(def.en, def.retraso ?? 0);
  const f = useCurrentFrame();
  const estilo = def.estilo ?? "etiqueta";
  const sello = estilo === "sello";
  const s = useAparicion(inicio, sello ? 320 : 220, sello ? 16 : 12);
  if (f < inicio) return null;
  const color = COLOR_NOMBRE[def.color ?? ""] ?? C.tinta;
  const escala = sello ? interpolate(s, [0, 1], [2.6, 1]) : interpolate(s, [0, 1], [0.3, 1]);
  const base: React.CSSProperties = {
    position: "absolute", left: def.x * ANCHO, top: def.y * ALTO,
    transform: `translate(-50%, -50%) scale(${escala}) rotate(${sello ? -6 : estilo === "etiqueta" ? -2 : -1}deg)`,
    opacity: sello ? Math.min(1, (f - inicio) / 3) : 1, whiteSpace: "pre", textAlign: "center",
  };
  let contenido: React.ReactNode;
  if (estilo === "pov") {
    contenido = (
      <div style={{ ...base, transform: `translate(-50%, -50%) scale(${interpolate(s, [0, 1], [0.85, 1])})`, fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 74,
        lineHeight: 1.12, color: def.color ? color : "#fff", WebkitTextStroke: `12px #000`, paintOrder: "stroke fill", textShadow: "0 6px 18px rgba(0,0,0,0.6)" }}>{def.texto}</div>
    );
  } else if (estilo === "grande") {
    contenido = (
      <div style={{ ...base, fontFamily: FUENTE_TITULO, fontSize: 104, lineHeight: 1, color: def.color ? color : oscuro ? C.papelClaro : C.tinta,
        WebkitTextStroke: `10px ${oscuro ? C.tinta : C.papelClaro}`, paintOrder: "stroke fill" }}>{def.texto}</div>
    );
  } else if (sello) {
    contenido = (
      <div style={{ ...base, fontFamily: FUENTE_TITULO, fontSize: 118, lineHeight: 1.05, color, border: `10px solid ${color}`, borderRadius: 24,
        padding: "8px 30px 0", background: "rgba(255,251,242,0.92)", boxShadow: `0 10px 0 rgba(0,0,0,0.15)` }}>{def.texto}</div>
    );
  } else {
    contenido = (
      <div style={{ ...base, fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 44, color, background: C.papelClaro,
        border: `6px solid ${C.tinta}`, borderRadius: 18, padding: "10px 26px", boxShadow: `8px 8px 0 ${C.tinta}` }}>{def.texto}</div>
    );
  }
  return (
    <>
      {sello && <Estallido x={def.x * ANCHO} y={def.y * ALTO} radio={Math.min(240, 90 + def.texto.length * 24)} local={f - inicio} />}
      {contenido}
      {estilo !== "pov" && <Sfx src={sello ? "golpe" : "pop"} en={inicio} vol={sello ? 0.55 : 0.4} />}
    </>
  );
};

/** Estrella de cómic que estalla detrás de un sello. */
const Estallido: React.FC<{ x: number; y: number; radio: number; local: number }> = ({ x, y, radio, local }) => {
  const s = Math.min(1, local / 5) * (1 + Math.max(0, 0.25 - local * 0.03));
  const puntas = 14;
  const d = Array.from({ length: puntas * 2 }).map((_, k) => {
    const a = (k / (puntas * 2)) * Math.PI * 2;
    const r = k % 2 ? radio * 0.62 : radio;
    return `${k ? "L" : "M"} ${Math.cos(a) * r} ${Math.sin(a) * r * 0.58}`;
  }).join(" ") + " Z";
  return (
    <svg style={{ position: "absolute", left: 0, top: 0 }} width={ANCHO} height={ALTO}>
      <g transform={`translate(${x} ${y}) rotate(${-6 + local * 0.6}) scale(${s})`}>
        <path d={d} fill={C.oroClaro} stroke={C.tinta} strokeWidth={8} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------- Objetos sueltos
export const Prop: React.FC<{ def: PropDef }> = ({ def }) => {
  const inicio = useMomento(def.en, def.retraso ?? 0);
  const f = useCurrentFrame();
  const s = useAparicion(inicio, 200, 11);
  if (f < inicio) return null;
  const local = f - inicio;
  let dy = 0, rot = 0, extra = 1;
  if (def.anim === "flotar") dy = Math.sin(local * 0.12) * 14;
  if (def.anim === "latir") extra = 1 + Math.sin(local * 0.25) * 0.05;
  if (def.anim === "temblar") rot = Math.sin(local * 1.7) * 4;
  const esc = (def.escala ?? 1) * s * extra;
  if (def.tipo === "contador") {
    const desde = def.desde ?? 0, hasta = def.hasta ?? 10, dur = def.frames ?? 30;
    const v = Math.round(interpolate(local, [0, dur], [desde, hasta], clamp));
    return (
      <>
        <div style={{ position: "absolute", left: def.x * ANCHO, top: def.y * ALTO, transform: `translate(-50%,-50%) scale(${s * (v === hasta ? 1 + Math.max(0, 0.15 - (local - dur) * 0.02) : 1)})`,
          fontFamily: FUENTE_TITULO, fontSize: 150, lineHeight: 1, color: C.rojo, WebkitTextStroke: `12px ${C.papelClaro}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>
          {v} {def.texto ?? ""}
        </div>
        {Array.from({ length: Math.ceil((hasta - desde) / 2) }).map((_, k) => (
          <Sfx key={k} src="tic" en={inicio + (k * 2 * dur) / Math.max(1, hasta - desde)} vol={0.35} />
        ))}
      </>
    );
  }
  return (
    <>
      <svg style={{ position: "absolute", left: 0, top: 0 }} width={ANCHO} height={ALTO}>
        <g transform={`translate(${def.x * ANCHO} ${def.y * ALTO + dy}) rotate(${rot}) scale(${esc})`}>
          <Icono tipo={def.tipo} f={local} />
        </g>
      </svg>
      <Sfx src="pop" en={inicio} vol={0.4} />
    </>
  );
};

// ---------------------------------------------------------------- Personajes
const ultimoCambio = (cambios: { inicio: number }[], f: number) => {
  let elegido = -1;
  cambios.forEach((c, k) => { if (c.inicio <= f) elegido = k; });
  return elegido;
};

export const Actor: React.FC<{ def: ActorDef; escalaDefecto?: number }> = ({ def, escalaDefecto = 1.5 }) => {
  const { t } = useEscena();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entra = useMomento(def.entra as Momento | undefined);
  const cambios = (def.cambios ?? []).map((c) => ({ ...c, inicio: useMomento(c.en) }));
  if (def.entra !== undefined && f < entra) return null;
  const k = ultimoCambio(cambios, f);
  const actual = k >= 0 ? cambios[k] : null;
  const desdeCambio = actual ? f - actual.inicio : 999;
  const aplastar = desdeCambio < 12 ? Math.cos(desdeCambio * 0.7) * (1 - desdeCambio / 12) : 0;
  const ap = spring({ frame: f - entra, fps, config: { stiffness: 180, damping: 12 } });
  const dyEntrada = def.entra !== undefined ? interpolate(ap, [0, 1], [380, 0]) : interpolate(ap, [0, 1], [40, 0]);
  let x = (def.x ?? 0.5) * ANCHO;
  let pose = actual?.pose ?? def.pose ?? "quieto";
  if (def.andar) {
    const llegada = Math.round(t.duracion * 0.6);
    x = interpolate(f, [0, llegada], [x - 0.45 * ANCHO, x], clamp);
    if (f < llegada) pose = "andar";
  }
  return (
    <>
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={ANCHO} height={ALTO}>
        <g transform={`translate(0 ${dyEntrada})`}>
          <Nico x={x} suelo={SUELO} escala={def.escala ?? escalaDefecto} pose={pose}
            expresion={actual?.expresion ?? def.expresion ?? "feliz"} equipo={actual?.equipo ?? def.equipo ?? []}
            mirar={def.mirar} f={f} id={def.id ?? "nico"} aplastar={aplastar} />
        </g>
      </svg>
      {cambios.map((c, i) => <Sfx key={i} src={c.pose === "sorpresa" ? "boing" : "pop"} en={c.inicio} vol={0.3} />)}
      {def.entra !== undefined && <Sfx src="whoosh" en={entra} vol={0.3} />}
    </>
  );
};

// ---------------------------------------------------------------- Reacciones
export interface ReaccionDef { emoji: string; en: Momento; x?: number; y?: number; tam?: number; retraso?: number; dura?: number }

/** Emoji de reacción (😱, 💀, 🤯…) que salta en una palabra, flota un poco y se va. Lo pone cada escena en "reacciones". */
const Reaccion: React.FC<{ def: ReaccionDef; n: number }> = ({ def, n }) => {
  const inicio = useMomento(def.en, def.retraso ?? 0);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dura = def.dura ?? 45;
  const local = f - inicio;
  const sonido = <Sfx src="boing" en={inicio} vol={0.22} />;
  if (local < 0 || local > dura) return sonido;
  const s = spring({ frame: local, fps, config: { stiffness: 260, damping: 11 } });
  const salida = interpolate(local, [dura - 8, dura], [1, 0], clamp);
  const lado = n % 2 ? 1 : -1;
  return (
    <>
      <div style={{
        position: "absolute", left: (def.x ?? 0.78) * ANCHO, top: (def.y ?? 0.36) * ALTO,
        transform: `translate(-50%,-50%) translateY(${-local * 1.2}px) scale(${s * salida}) rotate(${lado * (12 - s * 12) + Math.sin(local * 0.25) * 6}deg)`,
        fontSize: def.tam ?? 170, lineHeight: 1, fontFamily: "'Noto Color Emoji', sans-serif",
        filter: "drop-shadow(0 10px 0 rgba(0,0,0,0.25))",
      }}>{def.emoji}</div>
      {sonido}
    </>
  );
};

export const Reacciones: React.FC = () => {
  const { def } = useEscena();
  const lista: ReaccionDef[] = def.reacciones ?? [];
  return <>{lista.map((r, k) => <Reaccion key={k} def={r} n={k} />)}</>;
};
