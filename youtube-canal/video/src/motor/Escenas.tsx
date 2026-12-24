import { Barcos } from "./Barcos";
import { Cien } from "./Cien";
import { Foto } from "./Foto";
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Fondo } from "./Fondo";
import { Icono, Moneda } from "./Iconos";
import { Nico } from "./Nico";
import { Actor, Prop, Sfx, Texto, useAparicion } from "./Piezas";
import { ALTO, ANCHO, C, COLOR_NOMBRE, FUENTE_TEXTO, FUENTE_TITULO, SUELO, clamp, semilla } from "./tema";
import { ActorDef, PropDef, TextoDef, useEscena, useMomento } from "./tipos";

const capa: React.CSSProperties = { position: "absolute", left: 0, top: 0 };
const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const Titulo: React.FC<{ texto: string; y?: number }> = ({ texto, y = 0.17 }) => {
  const s = useAparicion(0, 240, 14);
  return (
    <div style={{ position: "absolute", left: ANCHO / 2, top: y * ALTO, transform: `translate(-50%,-50%) scale(${interpolate(s, [0, 1], [0.6, 1])}) rotate(-2deg)`,
      fontFamily: FUENTE_TITULO, fontSize: 92, color: C.tinta, WebkitTextStroke: `10px ${C.papelClaro}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>
      {texto}
    </div>
  );
};

// ---------------------------------------------------------------- Gancho (primer segundo)
/** Cada palabra del titular cae de golpe, una tras otra. La primera línea ya está asentada en el
 *  fotograma 0 (es el que se ve al deslizar) y el resto de palabras cae cada 2 fotogramas desde el 1. */
const PalabraGolpe: React.FC<{ texto: string; inicio: number; resaltada: boolean; tam: number }> = ({ texto, inicio, resaltada, tam }) => {
  const f = useCurrentFrame();
  const s = useAparicion(inicio, 520, 21);
  if (f < inicio) return <span style={{ display: "inline-block", opacity: 0, fontSize: resaltada ? tam * 1.12 : tam }}>{texto}</span>;
  const escala = interpolate(s, [0, 1], [1.4, 1]);
  const meneo = resaltada ? Math.sin((f - inicio) * 0.35) * 3 : 0;
  return (
    <span style={{ display: "inline-block", transform: `scale(${escala}) rotate(${meneo}deg)`, color: resaltada ? C.amarilloSub : "#fff",
      fontSize: resaltada ? tam * 1.12 : tam }}>
      {texto}
    </span>
  );
};

export const Gancho: React.FC = () => {
  const { def } = useEscena();
  const f = useCurrentFrame();
  const lineas: string[] = def.titular ?? [];
  const resaltar: string[] = def.resaltar ?? [];
  const latido = 1 + Math.sin(f * 0.2) * 0.02;
  const enPrimera = (lineas[0] ?? "").split(" ").length;
  let n = 0;
  const turno = () => { const k = n++; return k < enPrimera ? -12 : 1 + 2 * (k - enPrimera); };
  return (
    <AbsoluteFill>
      <Fondo tipo={def.fondo === "noche" ? "impacto_noche" : "impacto"} />
      <Actor def={{ ...(def.actor as ActorDef), x: 0.5, escala: 1.45 }} />
      <div style={{ ...capa, width: ANCHO, top: 305, display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
        transform: `scale(${latido})`, filter: "drop-shadow(0 14px 0 rgba(0,0,0,0.35))" }}>
        {lineas.map((l, k) => {
          const tam = l.length > 14 ? 96 : l.length > 11 ? 108 : 128;
          return (
            <div key={k} style={{ fontFamily: FUENTE_TITULO, fontSize: tam, lineHeight: 1.04, WebkitTextStroke: `18px ${C.tinta}`, paintOrder: "stroke fill",
              transform: `rotate(${[-3, 2, -2][k % 3]}deg)`, whiteSpace: "nowrap", display: "flex", gap: "0 26px" }}>
              {l.split(" ").map((w, i) => (
                <PalabraGolpe key={i} texto={w} inicio={turno()} tam={tam} resaltada={resaltar.includes(w) || resaltar.includes(l)} />
              ))}
            </div>
          );
        })}
      </div>
      <Sfx src="golpe" en={0} vol={0.6} />
      <Sfx src="whoosh" en={0} vol={0.35} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Escena libre
const Pelea: React.FC = () => {
  const f = useCurrentFrame();
  const cx = ANCHO / 2, cy = SUELO - 200;
  return (
    <>
      <svg style={capa} width={ANCHO} height={ALTO}>
        {Array.from({ length: 6 }).map((_, k) => {
          const a = f * 0.5 + k;
          return (
            <line key={`p${k}`} x1={cx + Math.cos(a) * 130} y1={cy + Math.sin(a) * 110} x2={cx + Math.cos(a) * 270} y2={cy + Math.sin(a) * 210}
              stroke={C.madera} strokeWidth={14} strokeLinecap="round" />
          );
        })}
        {Array.from({ length: 11 }).map((_, k) => {
          const ang = (k / 11) * Math.PI * 2;
          const r = 150 + Math.sin(f * 0.9 + k) * 14;
          return <circle key={k} cx={cx + Math.cos(ang) * r * 1.2} cy={cy + Math.sin(ang) * r * 0.8} r={95 + (k % 3) * 18} fill="#EFE6D3" stroke={C.tinta} strokeWidth={8} />;
        })}
        <ellipse cx={cx} cy={cy} rx={230} ry={150} fill="#EFE6D3" />
        {Array.from({ length: 5 }).map((_, k) => (
          <text key={`e${k}`} x={cx - 180 + k * 90} y={cy - 40 + Math.sin(f * 0.5 + k) * 30} fontSize={60} fill={C.oro} stroke={C.tinta} strokeWidth={4}>★</text>
        ))}
      </svg>
      {["¡ZAS!", "¡PAF!", "¡TOC!"].map((t, k) => {
        const inicio = 6 + k * 16;
        if (f < inicio) return null;
        const s = Math.min(1, (f - inicio) / 4);
        return (
          <div key={t} style={{ position: "absolute", left: [190, 860, 540][k], top: [760, 820, 1110][k], transform: `translate(-50%,-50%) scale(${s}) rotate(${[-12, 10, -4][k]}deg)`,
            fontFamily: FUENTE_TITULO, fontSize: 96, color: C.amarilloSub, WebkitTextStroke: `12px ${C.tinta}`, paintOrder: "stroke fill" }}>{t}</div>
        );
      })}
      {Array.from({ length: 8 }).map((_, k) => <Sfx key={k} src="zas" en={4 + k * 8} vol={0.35} />)}
    </>
  );
};

const FilaDiez: React.FC<{ en: number }> = ({ en }) => {
  const f = useCurrentFrame();
  const elegido = 6;
  const marcado = f >= en;
  return (
    <>
      <svg style={capa} width={ANCHO} height={ALTO}>
        {Array.from({ length: 10 }).map((_, k) => {
          const fila = k < 5 ? 0 : 1;
          const x = 140 + (k % 5) * 200 + fila * 0;
          const suelo = fila === 0 ? SUELO - 300 : SUELO;
          const esEl = k === elegido;
          return (
            <g key={k} opacity={marcado && !esEl ? 0.45 : 1}>
              {esEl && marcado && <circle cx={x} cy={suelo - 120} r={130 + Math.sin(f * 0.3) * 6} fill="none" stroke={C.rojo} strokeWidth={12} />}
              <Nico x={x} suelo={suelo} escala={0.72} pose={esEl && marcado ? "sorpresa" : "quieto"} expresion={esEl && marcado ? "asustado" : "serio"}
                equipo={["tunica", "casco"]} f={f + k * 7} id={`s${k}`} />
            </g>
          );
        })}
      </svg>
      <Sfx src="golpe" en={en} vol={0.45} />
    </>
  );
};

export const Escena: React.FC = () => {
  const { def } = useEscena();
  const efectoEn = useMomento(def.efecto_en);
  const actores: ActorDef[] = def.actores ?? [];
  const escalaDefecto = actores.length > 2 ? 1.25 : actores.length === 2 ? 1.4 : 1.55;
  return (
    <AbsoluteFill>
      <Fondo tipo={def.fondo} />
      {def.efecto === "pelea" && <Pelea />}
      {def.efecto === "fila_diez" && <FilaDiez en={efectoEn} />}
      {(def.props ?? []).map((p: PropDef, k: number) => <Prop key={`p${k}`} def={p} />)}
      {actores.map((a, k) => <Actor key={a.id ?? k} def={a} escalaDefecto={escalaDefecto} />)}
      {(def.textos ?? []).map((t: TextoDef, k: number) => <Texto key={`t${k}`} def={t} />)}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Cifra grande
const Monton: React.FC<{ n: number; inicio: number; cx: number; base: number; ancho: number }> = ({ n, inicio, cx, base, ancho }) => {
  const f = useCurrentFrame();
  return (
    <>
      <svg style={capa} width={ANCHO} height={ALTO}>
        {Array.from({ length: n }).map((_, k) => {
          const aparece = inicio + k * 2;
          if (f < aparece) return null;
          const col = k % 6, fila = Math.floor(k / 6);
          const x = cx - ancho / 2 + (col + 0.5) * (ancho / 6) + (fila % 2) * 18;
          const destino = base - fila * 40;
          const y = interpolate(f - aparece, [0, 8], [destino - 420, destino], { ...clamp, easing: (t) => 1 - (1 - t) * (1 - t) });
          return <g key={k} transform={`translate(${x} ${y}) scale(1, 0.55)`}><Moneda r={42} /></g>;
        })}
      </svg>
      {Array.from({ length: Math.ceil(n / 3) }).map((_, k) => <Sfx key={k} src="moneda" en={inicio + k * 6 + 6} vol={0.25} />)}
    </>
  );
};

export const Cifra: React.FC = () => {
  const { def } = useEscena();
  const f = useCurrentFrame();
  const inicio = useMomento(def.en);
  const dur = 24;
  const valor: number = def.valor;
  const v = interpolate(f, [inicio, inicio + dur], [0, valor], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const mostrado = def.decimales ? v.toFixed(def.decimales) : fmt(Math.round(v));
  const fin = f >= inicio + dur;
  const golpe = fin ? 1 + Math.max(0, 0.18 - (f - inicio - dur) * 0.03) : 1;
  const s = useAparicion(inicio, 200, 12);
  const conActor = !!def.actor;
  const monedas: number = def.monedas ?? 0;
  return (
    <AbsoluteFill>
      <Fondo tipo={def.fondo ?? "papel"} rayos={C.oroClaro} />
      {monedas > 0 && <Monton n={monedas} inicio={inicio + 6} cx={conActor ? 330 : ANCHO / 2} base={SUELO - 10} ancho={conActor ? 520 : 760} />}
      {def.icono && (
        <svg style={capa} width={ANCHO} height={ALTO}>
          <g transform={`translate(${ANCHO / 2} ${SUELO - 150}) scale(${2.2 * s})`}><Icono tipo={def.icono} f={f} /></g>
        </svg>
      )}
      {conActor && <Actor def={{ ...(def.actor as ActorDef), x: 0.78, escala: 1.15 }} />}
      {f >= inicio && (
        <div style={{ position: "absolute", left: ANCHO / 2, top: 520, transform: `translate(-50%,-50%) scale(${s * golpe}) rotate(-3deg)`, textAlign: "center", whiteSpace: "nowrap" }}>
          <div style={{ fontFamily: FUENTE_TITULO, fontSize: 290, lineHeight: 0.95, color: C.rojo, WebkitTextStroke: `16px ${C.tinta}`, paintOrder: "stroke fill",
            textShadow: `0 14px 0 rgba(0,0,0,0.15)` }}>
            {def.prefijo ?? ""}{mostrado}
          </div>
          <div style={{ fontFamily: FUENTE_TITULO, fontSize: 96, color: C.tinta, WebkitTextStroke: `8px ${C.papelClaro}`, paintOrder: "stroke fill", marginTop: -10 }}>
            {def.sufijo}
          </div>
        </div>
      )}
      {def.etiqueta && <Texto def={{ texto: def.etiqueta, en: def.en, retraso: 10, x: conActor ? 0.36 : 0.5, y: 0.43, estilo: "etiqueta" }} />}
      {(def.extras ?? []).map((e: { texto: string; en: string; estilo?: string }, k: number) => (
        <Texto key={k} def={{ texto: e.texto, en: e.en, x: conActor ? 0.4 : 0.5, y: 0.5 + k * 0.065, estilo: "etiqueta", color: e.estilo === "rojo" ? "rojo" : undefined }} />
      ))}
      {Array.from({ length: 8 }).map((_, k) => <Sfx key={k} src="tic" en={inicio + k * 3} vol={0.3} />)}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Lista
const FilaLista: React.FC<{ item: { icono: string; texto: string; en: string }; k: number; marca: string }> = ({ item, k, marca }) => {
  const inicio = useMomento(item.en);
  const f = useCurrentFrame();
  const s = useAparicion(inicio, 230, 14);
  if (f < inicio) return null;
  const y = 520 + k * 165;
  return (
    <>
      <div style={{ position: "absolute", left: 70, top: y, width: ANCHO - 140, height: 140, transform: `translateX(${interpolate(s, [0, 1], [700, 0])}px)`,
        display: "flex", alignItems: "center", background: C.papelClaro, border: `6px solid ${C.tinta}`, borderRadius: 26, boxShadow: `8px 8px 0 ${C.tinta}` }}>
        <svg width={150} height={140} style={{ flexShrink: 0 }}>
          <circle cx={75} cy={70} r={56} fill={C.papel} stroke={C.tinta} strokeWidth={5} />
          <g transform="translate(75 70) scale(0.78)"><Icono tipo={item.icono} f={f - inicio} /></g>
        </svg>
        <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 56, color: C.tinta, flex: 1, lineHeight: 1.05 }}>{item.texto}</div>
        {marca !== "ninguna" && (
          <div style={{ width: 96, height: 96, marginRight: 22, borderRadius: 48, background: marca === "menos" ? C.rojo : C.verde, border: `6px solid ${C.tinta}`,
            display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: FUENTE_TITULO, fontSize: 70, paddingTop: 8,
            transform: `scale(${s}) rotate(${(1 - s) * 90}deg)` }}>
            {marca === "menos" ? "−" : "✓"}
          </div>
        )}
      </div>
      <Sfx src={marca === "menos" ? "moneda" : "pop"} en={inicio} vol={0.4} />
      <Sfx src="whoosh" en={inicio} vol={0.25} />
    </>
  );
};

export const Lista: React.FC = () => {
  const { def } = useEscena();
  return (
    <AbsoluteFill>
      <Fondo tipo={def.fondo ?? "papel"} />
      <Titulo texto={def.titulo} y={0.19} />
      {(def.items ?? []).map((it: { icono: string; texto: string; en: string }, k: number) => (
        <FilaLista key={k} item={it} k={k} marca={def.marca ?? "check"} />
      ))}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Monedas que se van
export const Monedas: React.FC = () => {
  const { def } = useEscena();
  const f = useCurrentFrame();
  const quitar = useMomento(def.quitar_en);
  const total: number = def.inicio, quedan: number = def.final;
  const ultimas = quitar + (total - quedan) * 4 + 8;
  return (
    <AbsoluteFill>
      <Fondo tipo="papel" />
      <svg style={capa} width={ANCHO} height={ALTO}>
        {Array.from({ length: total }).map((_, k) => {
          const pila = k % 3, nivel = Math.floor(k / 3);
          const x0 = 200 + pila * 150, y0 = SUELO - 30 - nivel * 46;
          const orden = total - 1 - k;
          const sale = orden < total - quedan ? quitar + orden * 4 : Infinity;
          const t = Math.max(0, f - sale);
          const x = x0 + t * 22 * (pila - 1 || 1);
          const y = y0 - t * 34 + t * t * 1.2;
          const rot = t * 25;
          if (t > 40) return null;
          return <g key={k} transform={`translate(${x} ${y}) rotate(${rot}) scale(1, ${t > 0 ? 1 : 0.55})`}><Moneda r={50} /></g>;
        })}
      </svg>
      <Actor def={{ ...(def.actor as ActorDef), x: 0.78, escala: 1.3 }} />
      {Array.from({ length: total - quedan }).map((_, k) => <Sfx key={k} src="moneda" en={quitar + k * 4} vol={0.22} />)}
      <Texto def={{ texto: def.etiqueta, en: { frame: ultimas }, x: 0.5, y: 0.25, estilo: "sello", color: "rojo" }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Barras con monigote encima
const Barra: React.FC<{ b: { etiqueta: string; valor: number; texto_valor: string; color: string; en: string; equipo: string[]; expresion: string }; k: number; max: number }> = ({ b, k, max }) => {
  const inicio = useMomento(b.en);
  const f = useCurrentFrame();
  const s = useAparicion(inicio, 120, 14);
  if (f < inicio) return null;
  const cx = k === 0 ? 310 : 770;
  const base = SUELO - 20;
  const alto = (b.valor / max) * 430 * s;
  const color = COLOR_NOMBRE[b.color] ?? C.gris;
  return (
    <>
      <svg style={capa} width={ANCHO} height={ALTO}>
        <rect x={cx - 120} y={base - alto} width={240} height={alto} rx={14} fill={color} stroke={C.tinta} strokeWidth={8} />
        <Nico x={cx} suelo={base - alto - 4} escala={0.95} pose={b.expresion === "triste" ? "triste" : "celebrar"} expresion={b.expresion}
          equipo={b.equipo} f={f} id={b.etiqueta} mirar={k === 0 ? "der" : "izq"} />
      </svg>
      <div style={{ position: "absolute", left: cx, top: base - alto / 2, transform: "translate(-50%,-50%)", textAlign: "center", opacity: s, whiteSpace: "nowrap" }}>
        <div style={{ fontFamily: FUENTE_TITULO, fontSize: 78, color: "#fff", WebkitTextStroke: `8px ${C.tinta}`, paintOrder: "stroke fill" }}>{b.texto_valor}</div>
        <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 40, color: "#fff", WebkitTextStroke: `6px ${C.tinta}`, paintOrder: "stroke fill" }}>{b.etiqueta}</div>
      </div>
      <Sfx src="whoosh" en={inicio} vol={0.3} />
    </>
  );
};

export const Barras: React.FC = () => {
  const { def } = useEscena();
  const barras = def.barras ?? [];
  const max = Math.max(...barras.map((b: { valor: number }) => b.valor));
  return (
    <AbsoluteFill>
      <Fondo tipo="papel" />
      <Titulo texto={def.titulo} y={0.15} />
      {barras.map((b: never, k: number) => <Barra key={k} b={b} k={k} max={max} />)}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Cita en papiro, tablilla o pergamino
const Soporte: React.FC<{ tipo: string; x: number; y: number; w: number; h: number }> = ({ tipo, x, y, w, h }) => {
  if (tipo === "tablilla") {
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx={14} fill="#C9A06A" stroke={C.tinta} strokeWidth={9} />
        {Array.from({ length: 9 }).map((_, k) => (
          <path key={k} d={`M ${x + 20} ${y + 40 + k * (h / 9)} q ${w / 4} ${8 * Math.sin(k)} ${w / 2} 0 t ${w / 2 - 40} 0`} fill="none" stroke={C.madera} strokeWidth={3} opacity={0.5} />
        ))}
        <line x1={x + w / 2} y1={y + 10} x2={x + w / 2} y2={y + h - 10} stroke={C.madera} strokeWidth={4} opacity={0.6} strokeDasharray="14 10" />
      </g>
    );
  }
  if (tipo === "barro") {
    // tablilla de barro cocido con cuñas de escritura cuneiforme de fondo
    return (
      <g>
        <rect x={x - 10} y={y} width={w + 20} height={h} rx={46} fill="#D9B48A" stroke={C.tinta} strokeWidth={9} />
        <rect x={x + 6} y={y + 16} width={w - 12} height={h - 32} rx={34} fill="none" stroke="#B88A5C" strokeWidth={4} opacity={0.6} />
        {Array.from({ length: 11 }).map((_, k) => (
          <g key={k} opacity={0.28}>
            {Array.from({ length: 13 }).map((__, j) => {
              const cx = x + 40 + j * ((w - 80) / 12) + (semilla(`cu${k}-${j}`) - 0.5) * 16;
              const cy = y + 70 + k * ((h - 140) / 10);
              const t = semilla(`ct${k}-${j}`);
              return t < 0.55
                ? <path key={j} d={`M ${cx - 10} ${cy - 8} L ${cx + 10} ${cy} L ${cx - 10} ${cy + 8} Z`} fill="#7A5634" />
                : <path key={j} d={`M ${cx - 7} ${cy - 12} L ${cx + 7} ${cy - 12} L ${cx} ${cy + 10} Z`} fill="#7A5634" />;
            })}
          </g>
        ))}
        <path d={`M ${x + w - 60} ${y + 10} l -20 50 l 14 30 l -24 46`} fill="none" stroke="#8A6440" strokeWidth={4} opacity={0.7} />
      </g>
    );
  }
  if (tipo === "pared") {
    return (
      <g>
        <rect x={x - 30} y={y} width={w + 60} height={h} fill="#EAD3A8" stroke={C.tinta} strokeWidth={9} />
        <rect x={x - 30} y={y + h - 70} width={w + 60} height={70} fill="#B8452F" stroke={C.tinta} strokeWidth={9} />
        {[[0.02, 0.03, 0.1, 0.12], [0.9, 0.02, 0.97, 0.1], [0.03, 0.74, 0.1, 0.84], [0.9, 0.72, 0.97, 0.83]].map(([a, b, c, d], k) => (
          <path key={k} d={`M ${x + a * w} ${y + b * h} L ${x + ((a + c) / 2) * w + 12} ${y + ((b + d) / 2) * h} L ${x + c * w} ${y + d * h}`}
            fill="none" stroke="#9C7F57" strokeWidth={4} opacity={0.7} />
        ))}
      </g>
    );
  }
  if (tipo === "papiro") {
    const borde = Array.from({ length: 24 }).map((_, k) => `L ${x + w + (semilla(`b${k}`) - 0.5) * 14} ${y + (k / 23) * h}`).join(" ");
    const borde2 = Array.from({ length: 24 }).map((_, k) => `L ${x + (semilla(`c${k}`) - 0.5) * 14} ${y + h - (k / 23) * h}`).join(" ");
    return (
      <g>
        <path d={`M ${x} ${y} ${borde} ${borde2} Z`} fill="#E8D5A6" stroke={C.tinta} strokeWidth={7} strokeLinejoin="round" />
        {Array.from({ length: 14 }).map((_, k) => <line key={k} x1={x + 10} y1={y + 30 + k * (h / 14)} x2={x + w - 10} y2={y + 30 + k * (h / 14)} stroke="#C9AE74" strokeWidth={3} opacity={0.6} />)}
      </g>
    );
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#F3E3BE" stroke={C.tinta} strokeWidth={7} />
      {[y, y + h].map((yy) => (
        <g key={yy}>
          <rect x={x - 30} y={yy - 26} width={w + 60} height={52} rx={26} fill="#E2C994" stroke={C.tinta} strokeWidth={7} />
          <circle cx={x - 30} cy={yy} r={30} fill={C.madera} stroke={C.tinta} strokeWidth={7} />
          <circle cx={x + w + 30} cy={yy} r={30} fill={C.madera} stroke={C.tinta} strokeWidth={7} />
        </g>
      ))}
    </g>
  );
};

type RenglonDef = { texto: string; en: string; retraso?: number; monedas?: number };

const Renglon: React.FC<{ r: RenglonDef; y: number; pintado?: boolean }> = ({ r, y, pintado }) => {
  const inicio = useMomento(r.en, r.retraso ?? 0);
  const f = useCurrentFrame();
  const s = useAparicion(inicio, 240, 12);
  if (f < inicio) return null;
  const letras = Math.floor(interpolate(f - inicio, [0, 10], [0, r.texto.length], clamp));
  if (pintado) {
    // Letrero pintado a brocha en la pared (los precios de los bares de Pompeya), con las monedas que cuesta
    const n = r.monedas ?? 0;
    return (
      <>
        <div style={{ position: "absolute", left: 0, width: ANCHO, top: y, display: "flex", alignItems: "center", justifyContent: "center", gap: 26,
          transform: `scale(${s})` }}>
          {n > 0 && (
            <svg width={n * 62 + 10} height={80} style={{ flexShrink: 0 }}>
              {Array.from({ length: n }).map((_, k) => (
                <g key={k} transform={`translate(${36 + k * 62} 40)`}><Moneda r={30} /></g>
              ))}
            </svg>
          )}
          <div style={{ fontFamily: FUENTE_TITULO, fontSize: Math.min(70, Math.floor((n > 0 ? 1050 : 1350) / Math.max(1, r.texto.length))), color: "#A8321E", whiteSpace: "nowrap", lineHeight: 1 }}>{r.texto}</div>
        </div>
        <Sfx src={n > 0 ? "moneda" : "pop"} en={inicio} vol={0.35} />
      </>
    );
  }
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: y, fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: "italic", fontWeight: 700, fontSize: 46, color: "#4A2E12" }}>
        {r.texto.slice(0, letras)}
      </div>
      <Sfx src="tic" en={inicio} vol={0.3} />
    </>
  );
};

export const Cita: React.FC = () => {
  const { def } = useEscena();
  const f = useCurrentFrame();
  const enTrad = useMomento(def.en_traduccion);
  const extraEn = useMomento(def.extra?.en);
  const s = useAparicion(0, 160, 14);
  const x = 100, y = 300, w = ANCHO - 200, h = 800;
  const letrasOrig = def.original ? Math.floor(interpolate(f, [4, 40], [0, def.original.length], clamp)) : 0;
  const ts = useAparicion(enTrad, 220, 14);
  const renglones = def.renglones ?? [];
  return (
    <AbsoluteFill>
      <Fondo tipo="papel" />
      <div style={{ ...capa, width: ANCHO, height: ALTO, transform: `translateY(${interpolate(s, [0, 1], [500, 0])}px) rotate(${interpolate(s, [0, 1], [6, -1.5])}deg)` }}>
        <svg style={capa} width={ANCHO} height={ALTO}><Soporte tipo={def.soporte} x={x} y={y} w={w} h={h} /></svg>
        {def.titulo && (
          <div style={{ position: "absolute", left: ANCHO / 2, top: y + 60, transform: "translateX(-50%)", fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 38,
            color: C.rojoOscuro, whiteSpace: "nowrap" }}>{def.titulo}</div>
        )}
        {def.original && (
          <div style={{ position: "absolute", left: x + 60, top: y + 80, width: w - 120, fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: "italic",
            fontSize: 48, lineHeight: 1.25, color: "#4A2E12", textAlign: "center" }}>
            {def.original.slice(0, letrasOrig)}
          </div>
        )}
        {renglones.map((r: RenglonDef, k: number) =>
          def.soporte === "pared" ? <Renglon key={k} r={r} y={y + 190 + k * 170} pintado /> : <Renglon key={k} r={r} y={y + 150 + k * 92} />)}
        {def.traduccion && f >= enTrad && (
          <div style={{ position: "absolute", left: x + 50, top: y + 400, width: w - 100, textAlign: "center", transform: `scale(${ts})`,
            fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 56, lineHeight: 1.18, color: C.tinta,
            background: "rgba(255,212,59,0.55)", borderRadius: 18, padding: "14px 10px" }}>
            {def.traduccion}
          </div>
        )}
        <div style={{ position: "absolute", left: ANCHO / 2, top: y + h - (def.soporte === "pared" ? 54 : 70), transform: "translateX(-50%)", fontFamily: FUENTE_TEXTO, fontWeight: 700,
          fontSize: 34, color: def.soporte === "pared" ? C.papelClaro : "#6B5A45", whiteSpace: "nowrap" }}>— {def.fuente}</div>
      </div>
      {def.extra && (
        <Texto def={{ texto: def.extra.texto, en: def.extra.en, x: 0.5, y: 0.6, estilo: "etiqueta", color: "rojo" }} />
      )}
      {def.extra && f >= extraEn && (
        <svg style={capa} width={ANCHO} height={ALTO}>
          {["calcetin", "sandalia", "calzoncillo"].map((ic, k) => (
            <g key={ic} transform={`translate(${250 + k * 290} ${1050 + Math.sin((f - extraEn) * 0.15 + k) * 12}) scale(${Math.min(1, (f - extraEn - k * 8) / 6) > 0 ? 1.15 : 0})`}>
              <Icono tipo={ic} />
            </g>
          ))}
        </svg>
      )}
      {def.traduccion && <Sfx src="whoosh" en={enTrad} vol={0.3} />}
      <Sfx src="whoosh" en={0} vol={0.35} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Llamada a la acción
export const Cta: React.FC = () => {
  const { def } = useEscena();
  const f = useCurrentFrame();
  const enBoton = useMomento(def.en_boton);
  const bs = useAparicion(enBoton, 260, 10);
  const pulso = f >= enBoton ? 1 + Math.sin((f - enBoton) * 0.3) * 0.04 : 1;
  const toque = f - enBoton - 14;
  const manoY = toque > 0 && toque < 10 ? Math.sin((toque / 10) * Math.PI) * 18 : 0;
  return (
    <AbsoluteFill>
      <Fondo tipo="campamento" />
      <Actor def={{ ...(def.actor as ActorDef), x: 0.5, escala: 1.2 }} />
      <div style={{ position: "absolute", left: ANCHO / 2, top: 0.16 * ALTO, transform: "translate(-50%,-50%) rotate(-2deg)", fontFamily: FUENTE_TITULO,
        fontSize: Math.min(100, Math.floor(960 / (def.pregunta.length * 0.56))), color: "#fff", WebkitTextStroke: `14px ${C.tinta}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>
        {def.pregunta}
      </div>
      {f >= enBoton && (
        <div style={{ position: "absolute", left: ANCHO / 2, top: 0.255 * ALTO, transform: `translate(-50%,-50%) scale(${bs * pulso})`, display: "flex", alignItems: "center", gap: 18,
          background: C.rojo, border: `8px solid ${C.tinta}`, borderRadius: 60, padding: "18px 48px 10px", boxShadow: `0 ${12 - manoY / 2}px 0 ${C.tinta}`,
          fontFamily: FUENTE_TITULO, fontSize: 78, color: "#fff" }}>
          <svg width={70} height={70} viewBox="-35 -35 70 70" style={{ marginTop: -8 }}>
            <path d="M -28 -2 L 28 -24 L 12 28 L 2 6 Z M 2 6 L 28 -24" fill="#fff" stroke={C.tinta} strokeWidth={5} strokeLinejoin="round" />
          </svg>
          {def.boton}
        </div>
      )}
      {f >= enBoton + 8 && (
        <svg style={capa} width={ANCHO} height={ALTO}>
          <g transform={`translate(${ANCHO / 2 + 270} ${0.255 * ALTO + 95 + manoY})`}>
            <path d="M 0 0 L 0 -60 Q 0 -72 12 -72 Q 24 -72 24 -60 L 24 -26 L 50 -22 Q 64 -18 62 0 L 58 40 L 6 40 Z" fill="#fff" stroke={C.tinta} strokeWidth={7} strokeLinejoin="round" />
          </g>
        </svg>
      )}
      <Texto def={{ texto: def.siguiente, en: def.en_siguiente, x: 0.5, y: 0.325, estilo: "etiqueta" }} />
      <Sfx src="ding" en={enBoton} vol={0.45} />
      <Sfx src="pop" en={enBoton + 14} vol={0.4} />
    </AbsoluteFill>
  );
};

export const ESCENAS: Record<string, React.FC> = {
  barcos: Barcos, cien: Cien, foto: Foto, gancho: Gancho, escena: Escena, cifra: Cifra, lista: Lista, monedas: Monedas, barras: Barras, cita: Cita, cta: Cta,
};
