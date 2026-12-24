import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, interpolateColors, spring, useCurrentFrame } from "remotion";
import { Sfx } from "./Piezas";
import { ALTO, ANCHO, C, FPS, FUENTE_TEXTO, FUENTE_TITULO, clamp, semilla } from "./tema";
import { Momento, resolver, useEscena } from "./tipos";

/**
 * «Elige un muñequito»: cien muñequitos nacen a la vez y la Parca se los va llevando según la tabla
 * de vida de John Graunt (1662). Es un único plano secuencia: cada muñequito tiene número, gorro y
 * color propios y NUNCA se mueve de su sitio, para que se pueda seguir al que has elegido.
 */

// ---------------------------------------------------------------- Datos
/** Edades de la tabla de Graunt y cuántos de los cien mueren al llegar a cada una (quedan 64, 40, 25, 16, 10, 6, 3, 1). */
export const EDADES = [6, 16, 26, 36, 46, 56, 66, 76];
export const CAEN = [36, 24, 15, 9, 6, 4, 3, 2];
const GANADOR = 47;
/** Los que ya tienen destino fijo (número → etapa). El resto se sortea. */
const FIJOS: Record<number, number> = {
  35: 1, 33: 1, 13: 1, 69: 2, 7: 0, 1: 2, 50: 1, 42: 4, 77: 3, 23: 2, 99: 0, 22: 7, 100: 7, 96: 2, 95: 0, 5: 6, 61: 6, 78: 6, 10: 5, 91: 5, 39: 5, 84: 5,
};
const GAG = { dientes: 35, pena: 33, planeta: 13, susto: 96 } as const;

const COL = (n: number) => (n - 1) % 10;
const FIL = (n: number) => Math.floor((n - 1) / 10);
/** Filas al tresbolillo: el gorro de cada uno cae entre los dos de detrás y no tapa ningún número. */
const PX = (n: number) => 90 + COL(n) * 100 + (FIL(n) % 2 ? 25 : -25) + (semilla(`x${n}`) - 0.5) * 8;
const PY = (n: number) => 500 + FIL(n) * 104 + (semilla(`y${n}`) - 0.5) * 8;
const TAM = 1.14;
const HORIZONTE = 384;

const ETAPA: number[] = (() => {
  const et = new Array(101).fill(-1);
  const faltan = [...CAEN];
  for (const [n, e] of Object.entries(FIJOS)) { et[+n] = e; faltan[e]--; }
  const libres = Array.from({ length: 100 }, (_, k) => k + 1).filter((n) => et[n] < 0 && n !== GANADOR)
    .sort((a, b) => semilla(`muerte${a}`) - semilla(`muerte${b}`));
  let k = 0;
  faltan.forEach((c, e) => { for (let j = 0; j < c; j++) et[libres[k++]] = e; });
  return et;
})();

// ---------------------------------------------------------------- Muñequito
const TELAS = ["#E5484D", "#3B82D6", "#F2B01E", "#3FA65A", "#8B5CC7", "#F0813A", "#19A3A3", "#E0609B", "#6D7A8C", "#A3652F"];
const PELOS = ["#5A3A22", "#C8692E", "#2B2530", "#E3B34B", "#8A5A34"];
const tela = (n: number) => TELAS[(n * 7 + FIL(n) * 3) % 10];
const gorroDe = (n: number) => (n * 3 + FIL(n) * 7) % 10;

export type Cara = "feliz" | "contento" | "miedo" | "triste" | "susto" | "dolor" | "llanto" | "ko" | "arriba";
const T = { stroke: C.tinta, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const Gorro: React.FC<{ tipo: number; n: number; canas: number; detras?: boolean }> = ({ tipo, n, canas, detras }) => {
  const pelo = interpolateColors(canas, [0, 1], [PELOS[n % 5], "#E9E6DF"]);
  const color = TELAS[(n * 3 + 4) % 10];
  if (detras) {
    if (tipo === 2) return <path d="M -28 4 C -36 -34 36 -34 28 4 L 30 20 Q 24 24 18 18 L -18 18 Q -24 24 -30 20 Z" fill={pelo} {...T} strokeWidth={4} />;
    if (tipo === 9) return <g fill={interpolateColors(canas, [0, 1], ["#D9C6A5", "#F2EFE8"])} {...T} strokeWidth={4}>{[[-26, -6], [-29, 8], [-26, 21], [26, -6], [29, 8], [26, 21]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={9} />)}</g>;
    return null;
  }
  switch (tipo) {
    case 0: return (
      <g {...T} strokeWidth={4}><path d="M -18 -17 L -14 -48 Q 0 -52 14 -48 L 18 -17 Z" fill="#3B3440" /><path d="M -17 -23 L 17 -23" stroke={color} strokeWidth={6} /><ellipse cx={0} cy={-16} rx={35} ry={6.5} fill="#3B3440" /></g>
    );
    case 1: return (
      <g {...T} strokeWidth={4}><path d="M -28 2 C -36 -40 36 -40 28 2 C 18 -15 -18 -15 -28 2 Z" fill="#fff" /><path d="M -25 -6 C -16 -18 16 -18 25 -6" fill="none" stroke={color} strokeWidth={4} /></g>
    );
    case 2: return <path d="M -25 -3 C -26 -32 26 -32 25 -3 C 14 -16 2 -17 -6 -11 C -12 -7 -20 -8 -25 -3 Z" fill={pelo} {...T} strokeWidth={4} />;
    case 3: return <path d="M -2 -24 C -8 -36 8 -42 10 -33 C 11 -27 3 -26 4 -31" fill="none" {...T} stroke={pelo} strokeWidth={5} />;
    case 4: return (
      <g {...T} strokeWidth={4}><path d="M -26 -8 C -28 -42 28 -42 26 -8 Z" fill={color} /><path d="M -28 -9 Q 0 -19 28 -9" fill="none" stroke={C.tinta} strokeWidth={11} /><path d="M -28 -9 Q 0 -19 28 -9" fill="none" stroke="#fff" strokeWidth={5} /><circle cx={0} cy={-37} r={7} fill="#fff" /></g>
    );
    case 5: return (
      <g {...T} strokeWidth={4}><path d="M 14 -26 Q 30 -56 44 -40 Q 32 -34 22 -20 Z" fill="#fff" /><path d="M -20 -16 Q -20 -38 0 -38 Q 20 -38 20 -16 Z" fill={color} /><ellipse cx={0} cy={-15} rx={39} ry={8} fill={color} transform="rotate(-5)" /></g>
    );
    case 6: return <path d="M -25 -4 L -30 -22 L -18 -19 L -16 -36 L -5 -24 L 4 -40 L 10 -25 L 24 -33 L 21 -18 L 31 -16 L 25 -3 C 14 -14 -14 -14 -25 -4 Z" fill={pelo} {...T} strokeWidth={4} />;
    case 7: return (
      <g {...T} strokeWidth={4}><circle cx={0} cy={-32} r={11} fill={pelo} /><path d="M -25 -2 C -27 -32 27 -32 25 -2 C 14 -17 -14 -17 -25 -2 Z" fill={pelo} /><path d="M -8 -26 L 8 -26" stroke={color} strokeWidth={5} /></g>
    );
    case 8: return (
      <g {...T} strokeWidth={4}><path d="M 22 -10 L 40 -14 L 36 -4 L 42 4 L 24 -4 Z" fill={color} /><path d="M -26 -6 C -28 -36 28 -36 26 -6 Q 0 -16 -26 -6 Z" fill={color} />{[[-10, -20], [4, -24], [15, -16]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={2.6} fill="#fff" stroke="none" />)}</g>
    );
    default: return <path d="M -27 0 C -36 -20 -20 -36 -10 -32 C -4 -42 12 -40 14 -31 C 28 -34 34 -16 27 0 C 22 -14 -20 -16 -27 0 Z" fill={interpolateColors(canas, [0, 1], ["#D9C6A5", "#F2EFE8"])} {...T} strokeWidth={4} />;
  }
};

export const Rostro: React.FC<{ cara: Cara; mx: number; my: number; parpado: number; bebe: number; f: number }> = ({ cara, mx, my, parpado, bebe, f }) => {
  const ex = 9, ey = 0;
  const linea = { fill: "none", ...T, strokeWidth: 3.6 };
  const grande = cara === "miedo" || cara === "susto";
  const r = cara === "susto" ? 8.6 : 7;
  return (
    <g>
      {(cara === "feliz" || cara === "contento") && <g fill="#F49A9A" opacity={0.65}><circle cx={-16 + mx} cy={8 + my} r={4.2} /><circle cx={16 + mx} cy={8 + my} r={4.2} /></g>}
      {grande ? [-1, 1].map((s) => (
        <g key={s}><circle cx={s * ex} cy={ey - 2} r={r} fill="#fff" stroke={C.tinta} strokeWidth={2.6} /><circle cx={s * ex + mx * 0.75} cy={ey - 2 + my * 0.75} r={cara === "susto" ? 2 : 2.9} fill={C.tinta} /></g>
      )) : cara === "ko" ? [-1, 1].map((s) => <path key={s} d={`M ${s * ex - 4} ${ey - 5} l 8 8 M ${s * ex + 4} ${ey - 5} l -8 8`} {...linea} />)
        : cara === "contento" || cara === "llanto" || cara === "dolor" ? [-1, 1].map((s) => (
          <path key={s} d={cara === "contento" ? `M ${s * ex - 5 + mx * 0.5} ${ey + 1} q 5 -8 10 0` : cara === "llanto" ? `M ${s * ex - 5} ${ey - 2} q 5 6 10 0` : `M ${s * ex - s * 4} ${ey - 6} l ${s * 7} 5 l ${-s * 7} 5`} {...linea} />
        )) : [-1, 1].map((s) => <ellipse key={s} cx={s * ex + mx} cy={ey + my} rx={3.5 + bebe} ry={(4.6 + bebe) * parpado} fill={C.tinta} />)}
      {(cara === "triste" || cara === "llanto" || cara === "miedo") && [-1, 1].map((s) => <path key={s} d={`M ${s * 5 + mx * 0.4} ${-13 + my * 0.4} l ${s * 9} 3`} {...linea} strokeWidth={3} />)}
      {cara === "feliz" && <path d={`M ${-6 + mx} ${9 + my * 0.7} q 6 7 12 0`} {...linea} />}
      {cara === "arriba" && <circle cx={mx} cy={12 + my * 0.5} r={3} fill={C.tinta} />}
      {cara === "contento" && <path d={`M ${-9 + mx} ${7 + my * 0.7} q 9 15 18 0 Z`} fill={C.tinta} {...T} strokeWidth={3} />}
      {cara === "miedo" && <path d={`M ${-8 + mx * 0.6} 13 q 4 -5 8 0 q 4 5 8 0`} {...linea} />}
      {cara === "susto" && <ellipse cx={0} cy={14} rx={5} ry={7 + Math.sin(f) * 0.8} fill={C.tinta} />}
      {(cara === "triste" || cara === "ko") && <path d={`M ${-6 + mx} 14 q 6 -7 12 0`} {...linea} />}
      {cara === "llanto" && <path d="M -9 15 Q 0 2 9 15 Z" fill={C.tinta} {...T} strokeWidth={3} />}
      {cara === "dolor" && <path d="M -8 12 l 4 -4 l 4 4 l 4 -4 l 4 4" {...linea} />}
    </g>
  );
};

interface MiniProps {
  n: number; f: number; edad: number; cara: Cara; mx?: number; my?: number; brazos?: [number, number]; giro?: number;
  sx?: number; sy?: number; dy?: number; dx?: number; pies?: number; children?: React.ReactNode; palido?: number;
}
/** Un muñequito de los cien. Origen en los pies; mide unos 100 px. Los brazos, en grados desde abajo hacia fuera. */
const Mini: React.FC<MiniProps> = ({ n, f, edad, cara, mx = 0, my = 0, brazos = [22, 22], giro = 0, sx = 1, sy = 1, dy = 0, dx = 0, pies = 0, children, palido = 0 }) => {
  const talla = TAM * interpolate(edad, [0, 6, 16, 26, 60, 76], [0.88, 0.92, 0.97, 1, 1, 0.96], clamp);
  const pierna = interpolate(edad, [0, 6, 16, 26], [9, 13, 18, 20], clamp);
  const canas = interpolate(edad, [40, 62], [0, 1], clamp);
  const bebe = interpolate(edad, [2, 7], [1, 0], clamp);
  const barba = n % 3 !== 1 && edad > 21 ? interpolate(edad, [21, 28, 50, 76], [0, 0.42, 0.55, 0.62], clamp) : 0;
  const viejo = interpolate(edad, [52, 70], [0, 1], clamp);
  const fase = (f + Math.round(semilla(`p${n}`) * 90)) % 90;
  const cuerpo = -pierna - 38;
  const mano = (s: 1 | -1, a: number) => ({ x: s * (17 + Math.sin((a * Math.PI) / 180) * 23), y: cuerpo + 8 + Math.cos((a * Math.PI) / 180) * 23 });
  const mi = mano(-1, brazos[0]), md = mano(1, brazos[1]);
  const cabeza = cuerpo - 20;
  const barbaColor = interpolateColors(canas, [0, 1], [PELOS[n % 5], "#F2EFE8"]);
  return (
    <g transform={`translate(${PX(n) + dx} ${PY(n) + dy}) rotate(${giro}) scale(${talla * sx} ${talla * sy})`}>
      <g {...T} strokeWidth={5.4} fill="none">
        <path d={`M -8 ${-pierna - 2} L ${-9 - pies} -1 l -5 0 M 8 ${-pierna - 2} L ${9 + pies} -1 l 5 0`} />
        <path d={`M -14 ${cuerpo + 8} L ${mi.x} ${mi.y} M 14 ${cuerpo + 8} L ${md.x} ${md.y}`} />
      </g>
      {viejo > 0.4 && <path d={`M ${md.x + 1} ${md.y - 8} q 9 -7 9 3 L ${md.x + 10} 0`} fill="none" {...T} stroke="#8A5A34" strokeWidth={4.5} opacity={viejo} />}
      <path d={`M -15 ${cuerpo} Q 0 ${cuerpo - 4} 15 ${cuerpo} L 26 ${-pierna + 1} Q 0 ${-pierna + 8} -26 ${-pierna + 1} Z`} fill={tela(n)} {...T} strokeWidth={4.2} />
      <text x={0} y={-pierna - 6.5} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={900} fontSize={n === 100 ? 23 : 28} letterSpacing={-1.2} fill="#fff" stroke={C.tinta} strokeWidth={5} paintOrder="stroke" strokeLinejoin="round">{n}</text>
      <g transform={`translate(0 ${cabeza}) rotate(${viejo * -4})`}>
        <Gorro tipo={gorroDe(n)} n={n} canas={canas} detras />
        <circle r={25} fill={interpolateColors(palido, [0, 1], [C.piel, "#CFE3EE"])} stroke={C.tinta} strokeWidth={4.6} />
        {barba > 0 && (gorroDe(n) % 2 || edad > 40) && <path d={`M -22 9 Q ${-22 * Math.min(1, barba)} ${10 + 28 * barba} 0 ${12 + 32 * barba} Q ${22 * Math.min(1, barba)} ${10 + 28 * barba} 22 9 Q 12 6 6 7 Q 0 4 -6 7 Q -12 6 -22 9 Z`} fill={barbaColor} {...T} strokeWidth={3.4} />}
        <Rostro cara={cara} mx={mx} my={my} parpado={fase < 4 ? 0.15 : 1} bebe={bebe} f={f} />
        {barba > 0 && !(gorroDe(n) % 2) && edad <= 40 && <path d="M -9 9 q 4 -5 9 -1 q 5 -4 9 1" fill="none" {...T} stroke={barbaColor} strokeWidth={4.5} />}
        <Gorro tipo={gorroDe(n)} n={n} canas={canas} />
        {children}
      </g>
    </g>
  );
};

const Lapida: React.FC<{ n: number; k: number; noche: number; f: number }> = ({ n, k, noche, f }) => {
  const s = spring({ frame: k, fps: FPS, config: { stiffness: 260, damping: 13 } });
  if (k < 0) return null;
  return (
    <g transform={`translate(${PX(n)} ${PY(n)}) rotate(${(semilla(`l${n}`) - 0.5) * 12}) scale(${TAM * (0.6 + 0.4 * s)} ${TAM * s})`}>
      <ellipse cx={0} cy={0} rx={27} ry={6} fill="#2A3A22" opacity={0.28} />
      <path d="M -19 0 L -19 -32 Q -19 -50 0 -50 Q 19 -50 19 -32 L 19 0 Z" fill={interpolateColors(noche, [0, 1], ["#D3D2CC", "#A9B0C4"])} {...T} strokeWidth={4} />
      <path d="M -12 -33 Q -11 -43 0 -43" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.75} />
      <text x={0} y={-15} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={900} fontSize={n === 100 ? 16 : 20} letterSpacing={-0.8} fill="#6B6961">{n}</text>
      {noche > 0.05 && (
        <g opacity={noche}>
          <circle cx={25} cy={-13} r={15 + Math.sin(f * 0.5 + n) * 1.5} fill="#FFC24D" opacity={0.24} />
          <rect x={22} y={-8} width={6} height={8} rx={1.5} fill="#FDF6E3" stroke={C.tinta} strokeWidth={2} />
          <path d={`M 25 -8 q -5 -5 ${Math.sin(f * 0.6 + n) * 1.6} -13 q 5 8 ${-Math.sin(f * 0.6 + n) * 1.6} 13 Z`} fill="#FFD43B" stroke="#E0701F" strokeWidth={1.6} />
        </g>
      )}
      <path d="M -24 1 l 4 -9 l 4 9 M 15 1 l 4 -8 l 5 8" fill="none" stroke="#4E8A3A" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Fantasmita que sube al cielo, con aro y alitas. */
const Fantasma: React.FC<{ n: number; k: number; dur?: number }> = ({ n, k, dur = 40 }) => {
  if (k < 0 || k > dur) return null;
  const p = k / dur;
  const sube = 30 + Easing.out(Easing.quad)(p) * 190;
  const s = interpolate(k, [0, 6], [0.3, 1], clamp);
  const ala = Math.sin(k * 0.9) * 22;
  return (
    <g transform={`translate(${PX(n) + Math.sin(k * 0.22 + n) * 12} ${PY(n) - sube}) scale(${s * 0.92})`} opacity={interpolate(p, [0, 0.6, 1], [0.96, 0.9, 0], clamp)}>
      <g fill="#fff" {...T} strokeWidth={3}>
        <path d="M -17 -2 q -22 -16 -26 2 q 10 12 26 8 Z" transform={`rotate(${ala} -17 2)`} />
        <path d="M 17 -2 q 22 -16 26 2 q -10 12 -26 8 Z" transform={`rotate(${-ala} 17 2)`} />
        <path d="M -20 0 C -20 -30 20 -30 20 0 L 20 22 q -5 8 -10 0 q -5 8 -10 0 q -5 8 -10 0 q -5 8 -10 0 Z" />
      </g>
      <circle cx={-7} cy={-3} r={2.8} fill={C.tinta} /><circle cx={7} cy={-3} r={2.8} fill={C.tinta} />
      <ellipse cx={0} cy={7} rx={3} ry={4} fill={C.tinta} />
      <ellipse cx={0} cy={-31} rx={13} ry={4} fill="none" stroke={C.tinta} strokeWidth={6} /><ellipse cx={0} cy={-31} rx={13} ry={4} fill="none" stroke="#FFD43B" strokeWidth={3.4} />
    </g>
  );
};

const Nube: React.FC<{ n: number; k: number }> = ({ n, k }) => {
  if (k < 0 || k > 12) return null;
  const p = k / 12;
  return (
    <g transform={`translate(${PX(n)} ${PY(n) - 42})`} opacity={1 - p * p}>
      {Array.from({ length: 7 }).map((_, j) => {
        const a = (j / 7) * 6.283 + n;
        return <circle key={j} cx={Math.cos(a) * 46 * Math.sqrt(p)} cy={Math.sin(a) * 36 * Math.sqrt(p)} r={19 * (1 - p * 0.75)} fill="#fff" stroke={C.tinta} strokeWidth={2.6} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- La Parca
type CaraParca = "sonrisa" | "aburrida" | "sorpresa" | "guino";
interface ParcaProps { x: number; y: number; e: number; f: number; guadana: number; dir?: 1 | -1; cara?: CaraParca; mx?: number; my?: number; inclina?: number; opacidad?: number; reloj?: number; encoge?: number }
const TELA_PARCA = "#2C2440";
const Parca: React.FC<ParcaProps> = ({ x, y, e, f, guadana, dir = 1, cara = "sonrisa", mx = 0, my = 0, inclina = 0, opacidad = 1, reloj = 0, encoge = 0 }) => {
  const flota = Math.sin(f * 0.16) * 9;
  const bajo = Array.from({ length: 9 }).map((_, k) => {
    const bx = 104 - k * 26;
    return `L ${bx} ${(k % 2 ? 16 : -14) + Math.sin(f * 0.35 + k) * 7}`;
  }).join(" ");
  const hueso = { fill: "#FBF7EC", ...T, strokeWidth: 6 };
  const mano = { x: 98, y: -118 - encoge * 30 };
  return (
    <g transform={`translate(${x} ${y + flota}) rotate(${inclina}) scale(${e * dir} ${e})`} opacity={opacidad}>
      {/* guadaña */}
      <g transform={`translate(${mano.x} ${mano.y}) rotate(${guadana})`} {...T}>
        <path d="M 0 150 L 0 -178" stroke={C.tinta} strokeWidth={19} /><path d="M 0 150 L 0 -178" stroke="#A66E3C" strokeWidth={9} />
        <path d="M 8 -192 C -58 -236 -158 -214 -204 -112 C -146 -160 -70 -168 8 -156 Z" fill="#DCE4EA" strokeWidth={7} />
        <path d="M -14 -190 C -70 -208 -134 -190 -174 -142" fill="none" stroke="#fff" strokeWidth={7} opacity={0.9} />
      </g>
      {/* túnica */}
      <path d={`M 0 -306 C 78 -308 102 -250 90 -196 C 116 -140 116 -60 108 -8 ${bajo} L -108 -8 C -116 -60 -116 -140 -90 -196 C -102 -250 -78 -304 0 -306 Z`} fill={TELA_PARCA} {...T} strokeWidth={9} />
      <path d="M -72 -170 C -88 -110 -86 -60 -80 -20 M -30 -120 C -36 -80 -34 -50 -34 -14 M 34 -110 C 40 -70 38 -40 36 -14" fill="none" stroke="#443A60" strokeWidth={8} strokeLinecap="round" />
      <path d="M -62 -268 C -40 -296 30 -300 58 -272" fill="none" stroke="#5A4E7C" strokeWidth={8} strokeLinecap="round" />
      {/* cara */}
      <ellipse cx={6} cy={-216} rx={68} ry={68} fill="#140F20" stroke={C.tinta} strokeWidth={6} />
      <g transform="translate(8 -214)">
        <path d="M -48 -8 C -50 -62 50 -62 48 -8 C 48 14 38 20 34 24 L 32 42 Q 0 54 -32 42 L -34 24 C -38 20 -48 14 -48 -8 Z" fill="#FBF7EC" {...T} strokeWidth={5} />
        {[-1, 1].map((s) => cara === "guino" && s === 1
          ? <path key={s} d="M 8 -6 q 12 -14 24 0" fill="none" {...T} strokeWidth={7} />
          : (
            <g key={s}>
              <ellipse cx={s * 20} cy={-9} rx={14} ry={cara === "sorpresa" ? 19 : 16} fill={C.tinta} />
              <circle cx={s * 20 + mx * 1.1} cy={-9 + my * 1.1} r={5} fill={cara === "sorpresa" ? "#fff" : "#FFD43B"} />
              {cara === "aburrida" && <path d={`M ${s * 20 - 17} -27 L ${s * 20 + 17} -27 L ${s * 20 + 17} -11 L ${s * 20 - 17} -11 Z`} fill="#FBF7EC" stroke="none" />}
              {cara === "aburrida" && <path d={`M ${s * 20 - 15} -11 L ${s * 20 + 15} -11`} {...T} strokeWidth={5} />}
            </g>
          ))}
        <path d="M 0 8 l -5 9 l 10 0 Z" fill={C.tinta} />
        {cara === "sorpresa" ? <ellipse cx={0} cy={34} rx={9} ry={9} fill={C.tinta} />
          : cara === "aburrida" ? <path d="M -16 32 L 16 32" {...T} strokeWidth={5} />
          : <g {...T} fill="none" strokeWidth={4.4}><path d="M -27 25 Q 0 45 27 25" />{[-14, 0, 14].map((q) => <path key={q} d={`M ${q} ${28 + (q ? 0 : 3)} l 0 10`} />)}</g>}
      </g>
      {/* brazos */}
      <path d={`M 66 -166 Q 96 -150 ${mano.x} ${mano.y}`} fill="none" stroke={C.tinta} strokeWidth={42} strokeLinecap="round" />
      <path d={`M 66 -166 Q 96 -150 ${mano.x} ${mano.y}`} fill="none" stroke={TELA_PARCA} strokeWidth={26} strokeLinecap="round" />
      <circle cx={mano.x + 2} cy={mano.y + 6} r={15} {...hueso} />
      {(reloj > 0 || encoge > 0) && (() => {
        const hx = -104 - encoge * 12, hy = -112 - Math.max(reloj * 34, encoge * 44);
        return (
          <g>
            <path d={`M -64 -164 Q -92 -140 ${hx} ${hy}`} fill="none" stroke={C.tinta} strokeWidth={42} strokeLinecap="round" />
            <path d={`M -64 -164 Q -92 -140 ${hx} ${hy}`} fill="none" stroke={TELA_PARCA} strokeWidth={26} strokeLinecap="round" />
            <circle cx={hx} cy={hy} r={15} {...hueso} />
            {reloj > 0 && (
              <g transform={`translate(${hx - 4} ${hy - 52}) scale(${reloj})`} {...T} strokeWidth={6}>
                <path d="M -24 -38 L 24 -38 L 4 0 L 24 38 L -24 38 L -4 0 Z" fill="#D8F0FA" />
                <path d="M -17 34 L 17 34 L 0 12 Z" fill="#E9B949" strokeWidth={0} />
                <path d="M -30 -42 L 30 -42 M -30 42 L 30 42" stroke="#8A5A34" strokeWidth={12} />
              </g>
            )}
          </g>
        );
      })()}
    </g>
  );
};

// ---------------------------------------------------------------- Escenario
const EJE = [0, 3, 6, 20, 32, 44, 56, 66, 76];
const CIELO_A = ["#FF9E7A", "#FFCF9A", "#6CC4F2", "#4FB2EE", "#79C2E8", "#F7B24D", "#E8604F", "#5B3F86", "#10173A"];
const CIELO_B = ["#FFE7B8", "#FFF6D8", "#D3F1FF", "#CDEFFF", "#FFF0C2", "#FFE1A0", "#FFC274", "#E98277", "#34437C"];
const PRADO_A = ["#C3E08A", "#B5DF7F", "#A5DD74", "#98D868", "#B0D862", "#CFCB5E", "#C79F55", "#6E8367", "#35605A"];
const PRADO_B = ["#8CC662", "#80C259", "#74BF50", "#69B848", "#80B544", "#A3A244", "#8F7440", "#465F54", "#1D3F42"];
const CIUDAD = ["#D98E77", "#D3A98C", "#8FB8D0", "#84B0CC", "#A9B49A", "#C98F55", "#99494A", "#40306A", "#0C1230"];
const tono = (paleta: string[], edad: number) => interpolateColors(edad, EJE, paleta);

const SILUETA = (() => {
  let d = "M -400 0 ", x = -400, k = 0;
  while (x < 1480) {
    const w = 34 + semilla(`w${k}`) * 40, h = 22 + semilla(`h${k}`) * 34;
    d += `L ${x} ${-h} L ${x + w / 2} ${-h - 20 - semilla(`t${k}`) * 16} L ${x + w} ${-h} `;
    x += w; k++;
  }
  return d + "L 1480 0 Z";
})();

const Escenario: React.FC<{ f: number; edad: number; noche: number }> = ({ f, edad, noche }) => {
  const sol = interpolate(edad, [0, 62], [0, 1], clamp);
  const luna = interpolate(edad, [62, 76], [0, 1], clamp);
  const ciudad = tono(CIUDAD, edad);
  return (
    <>
      <defs>
        <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tono(CIELO_A, edad)} /><stop offset="1" stopColor={tono(CIELO_B, edad)} /></linearGradient>
        <linearGradient id="prado" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tono(PRADO_A, edad)} /><stop offset="1" stopColor={tono(PRADO_B, edad)} /></linearGradient>
      </defs>
      <rect x={-400} y={-600} width={1880} height={HORIZONTE + 640} fill="url(#cielo)" />
      {noche > 0.05 && Array.from({ length: 60 }).map((_, k) => (
        <circle key={k} cx={semilla(`ex${k}`) * 1300 - 110} cy={semilla(`ey${k}`) * 420 - 90} r={1.6 + semilla(`er${k}`) * 2.6} fill="#fff" opacity={noche * (0.45 + 0.5 * Math.abs(Math.sin(f * 0.06 + k)))} />
      ))}
      {sol < 1 && (
        <g transform={`translate(${60 + sol * 960} ${330 - Math.sin(sol * Math.PI) * 250})`}>
          <circle r={112} fill="#FFF3B0" opacity={0.35} /><circle r={70} fill={interpolateColors(sol, [0, 0.5, 1], ["#FFC24D", "#FFE04D", "#FF6B3D"])} />
        </g>
      )}
      {luna > 0 && (
        <g transform={`translate(${880} ${430 - luna * 300})`}><circle r={74} fill="#FDF6D8" opacity={0.16} /><circle r={50} fill="#FDF6D8" /><circle cx={-16} cy={-10} r={9} fill="#E8DDB5" /><circle cx={14} cy={14} r={12} fill="#E8DDB5" /><circle cx={12} cy={-20} r={6} fill="#E8DDB5" /></g>
      )}
      {[0, 1, 2].map((k) => {
        const x = ((k * 520 + f * 0.7) % 1700) - 300;
        return <g key={k} transform={`translate(${x} ${70 + k * 74}) scale(${1 - k * 0.16})`} fill="#fff" opacity={0.75 * (1 - noche)}><ellipse rx={92} ry={24} /><circle cx={-28} cy={-18} r={30} /><circle cx={24} cy={-24} r={38} /></g>;
      })}
      {/* Londres: casas, la vieja San Pablo (torre sin aguja) y la Torre */}
      <g transform={`translate(0 ${HORIZONTE + 4})`} fill={ciudad}>
        <path d={SILUETA} />
        <path d="M 196 0 L 196 -74 L 232 -96 L 262 -74 L 262 -138 L 270 -150 L 278 -138 L 306 -138 L 314 -150 L 322 -138 L 322 -74 L 420 -74 L 452 -96 L 470 -74 L 470 0 Z" />
        <path d="M 770 0 L 770 -92 L 778 -92 L 786 -120 L 794 -92 L 802 -92 L 802 -80 L 868 -80 L 868 -92 L 876 -92 L 884 -120 L 892 -92 L 900 -92 L 900 0 Z" />
        {noche > 0.1 && Array.from({ length: 30 }).map((_, k) => <rect key={k} x={-20 + k * 38 + semilla(`v${k}`) * 12} y={-16 - semilla(`vy${k}`) * 26} width={7} height={10} fill="#FFD76A" opacity={noche * 0.9} />)}
        {[120, 560, 980].map((x, k) => Array.from({ length: 4 }).map((_, j) => {
          const t = ((f * 0.8 + j * 22 + k * 9) % 88) / 88;
          return <circle key={`${k}-${j}`} cx={x + t * 34} cy={-66 - t * 70} r={6 + t * 13} fill="#fff" opacity={0.4 * (1 - t) * (1 - noche * 0.7)} />;
        }))}
      </g>
      <path d={`M -400 ${HORIZONTE + 10} Q 200 ${HORIZONTE - 14} 540 ${HORIZONTE + 2} T 1480 ${HORIZONTE + 6} L 1480 2300 L -400 2300 Z`} fill="url(#prado)" />
      {Array.from({ length: 11 }).map((_, k) => (
        <path key={k} d={`M -400 ${HORIZONTE + 116 + k * 102} Q 270 ${HORIZONTE + 98 + k * 102} 540 ${HORIZONTE + 114 + k * 102} T 1480 ${HORIZONTE + 110 + k * 102}`} fill="none" stroke="#fff" strokeWidth={26} opacity={0.055} />
      ))}
      {Array.from({ length: 74 }).map((_, k) => {
        const x = semilla(`gx${k}`) * 1080, y = HORIZONTE + 40 + semilla(`gy${k}`) * 1420;
        const v = Math.sin(f * 0.08 + k) * 2.5;
        return k % 3 ? <path key={k} d={`M ${x} ${y} q ${-3 + v} -10 ${-7 + v} -15 M ${x + 4} ${y} q ${v} -13 ${v} -20 M ${x + 8} ${y} q ${3 + v} -9 ${7 + v} -14`} fill="none" stroke={tono(PRADO_B, edad)} strokeWidth={4} strokeLinecap="round" />
          : <g key={k} transform={`translate(${x} ${y})`} opacity={1 - noche * 0.6}>{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.257) * 5} cy={Math.sin(j * 1.257) * 5} r={4} fill={["#fff", "#FFD6E6", "#FFF2A8"][k % 9 === 0 ? 0 : k % 2 ? 1 : 2]} />)}<circle r={3.4} fill="#F2B01E" /></g>;
      })}
      {[[-10, 1890, 1.5], [170, 1930, 1.15], [905, 1925, 1.2], [1090, 1880, 1.6], [540, 1975, 1.3]].map(([x, y, e], k) => (
        <g key={k} transform={`translate(${x} ${y}) scale(${e}) rotate(${Math.sin(f * 0.05 + k) * 1.2})`}>
          <path d="M -120 60 C -150 -10 -110 -60 -66 -50 C -50 -104 20 -110 36 -62 C 84 -84 134 -40 112 0 C 134 20 130 50 120 60 Z" fill={tono(PRADO_B, edad)} />
          <path d="M -120 60 C -150 -10 -110 -60 -66 -50 C -50 -104 20 -110 36 -62 C 84 -84 134 -40 112 0 C 134 20 130 50 120 60 Z" fill="#0B2A16" opacity={0.26} />
          {Array.from({ length: 7 }).map((_, j) => <circle key={j} cx={-90 + j * 30} cy={-20 - semilla(`m${k}${j}`) * 40} r={7} fill={["#FFD6E6", "#fff", "#FFF2A8"][j % 3]} opacity={1 - noche * 0.6} />)}
        </g>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- Utilidades de tiempo
const suave = Easing.inOut(Easing.cubic);
export interface Clave { f: number; [k: string]: number }
/** Interpola una lista de fotogramas clave (todas las claves llevan los mismos campos). */
export const claves = (lista: Clave[], f: number): Clave => {
  if (f <= lista[0].f) return lista[0];
  for (let k = 1; k < lista.length; k++) {
    if (f < lista[k].f) {
      const a = lista[k - 1], b = lista[k];
      const p = suave((f - a.f) / Math.max(1, b.f - a.f));
      const r: Clave = { f };
      for (const c of Object.keys(b)) if (c !== "f") r[c] = a[c] + (b[c] - a[c]) * p;
      return r;
    }
  }
  return lista[lista.length - 1];
};

/** Ordena los que caen en una etapa en un recorrido corto, como si la Parca pasara de uno a otro. */
const recorrido = (lista: number[], desde: number): number[] => {
  const quedan = [...lista], res: number[] = [];
  let px = desde > 0 ? 1080 : 0, py = 500;
  while (quedan.length) {
    quedan.sort((a, b) => Math.hypot(PX(a) - px, PY(a) - py) - Math.hypot(PX(b) - px, PY(b) - py));
    const n = quedan.shift()!;
    res.push(n); px = PX(n); py = PY(n);
  }
  return res;
};

// ---------------------------------------------------------------- Rótulos (fijos en pantalla)
export const Ficha: React.FC<{ x: number; titulo: string; valor: string; color: string; latido: number; entra: number }> = ({ x, titulo, valor, color, latido, entra }) => (
  <div style={{ position: "absolute", left: x, top: 92, width: 420, height: 196, transform: `translate(-50%, ${(1 - entra) * -340}px) scale(${1 + latido * 0.1})`, background: C.papelClaro,
    border: `8px solid ${C.tinta}`, borderRadius: 34, boxShadow: `0 10px 0 ${C.tinta}`, display: "flex", alignItems: "center", justifyContent: "center", gap: valor.length > 2 ? 14 : 22, boxSizing: "border-box" }}>
    <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 38, color: C.tinta, letterSpacing: 1 }}>{titulo}</div>
    <div style={{ fontFamily: FUENTE_TITULO, fontSize: valor.length > 2 ? 124 : 142, lineHeight: 1, color, paddingTop: 22, minWidth: 150, textAlign: "center" }}>{valor}</div>
  </div>
);

export const Cartel: React.FC<{ f: number; desde: number; hasta: number; titulo: string; pie: string; top?: number }> = ({ f, desde, hasta, titulo, pie, top = 462 }) => {
  if (f < desde || f >= hasta) return null;
  const s = spring({ frame: f - desde, fps: FPS, config: { stiffness: 300, damping: 14 } });
  const fuera = interpolate(f, [hasta - 5, hasta], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 540, top, transform: `translate(-50%,-50%) translateY(${-fuera * 120}px) rotate(${-3 + (1 - s) * 12}deg) scale(${0.4 + 0.6 * s})`, opacity: 1 - fuera, background: "#F7E8C4",
      border: `8px solid ${C.tinta}`, borderRadius: 14, boxShadow: `10px 12px 0 rgba(30,27,24,0.85)`, padding: "20px 44px 16px", textAlign: "center", whiteSpace: "nowrap" }}>
      <div style={{ fontFamily: FUENTE_TITULO, fontSize: 112, lineHeight: 0.95, color: C.rojo, paddingTop: 12 }}>{titulo}</div>
      <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 36, color: C.tinta, marginTop: 2 }}>{pie}</div>
    </div>
  );
};

export const Titulo: React.FC<{ y: number; s: number; cuenta: string | null; pulso: number; lineas?: [string, string] }> = ({ y, s, cuenta, pulso, lineas = ["ELIGE UN", "MUÑEQUITO"] }) => (
  <div style={{ position: "absolute", left: 0, width: ANCHO, top: 78 + y, textAlign: "center", transform: `scale(${s})`, transformOrigin: "50% 40%" }}>
    <div style={{ fontFamily: FUENTE_TITULO, fontSize: 132, lineHeight: 1.0, color: "#fff", WebkitTextStroke: `22px ${C.tinta}`, paintOrder: "stroke fill", letterSpacing: 2 }}>{lineas[0]}<br /><span style={{ color: "#FFD43B" }}>{lineas[1]}</span></div>
    {cuenta && <div style={{ position: "absolute", left: 846, top: -58, width: 170, height: 170, borderRadius: 100, background: C.rojo, border: `9px solid ${C.tinta}`, boxShadow: `0 9px 0 ${C.tinta}`, fontFamily: FUENTE_TITULO, fontSize: 124, lineHeight: "186px", color: "#fff", transform: `scale(${pulso}) rotate(8deg)` }}>{cuenta}</div>}
  </div>
);

const Bocadillo: React.FC<{ n: number; k: number; texto: string }> = ({ n, k, texto }) => {
  if (k < 0 || k > 24) return null;
  const s = spring({ frame: k, fps: FPS, config: { stiffness: 340, damping: 14 } }) * interpolate(k, [20, 24], [1, 0], clamp);
  return (
    <g transform={`translate(${PX(n) + 26} ${PY(n) - 128}) scale(${s})`}>
      <path d="M -46 -34 Q -46 -52 -26 -52 L 38 -52 Q 58 -52 58 -34 L 58 -16 Q 58 2 38 2 L -8 2 L -26 20 L -24 2 Q -46 2 -46 -16 Z" fill="#fff" {...T} strokeWidth={5} />
      <text x={6} y={-13} textAnchor="middle" fontFamily={FUENTE_TITULO} fontSize={34} fill={C.tinta}>{texto}</text>
    </g>
  );
};

// ---------------------------------------------------------------- Escena
export const Cien: React.FC = () => {
  const { def, t } = useEscena();
  const f = useCurrentFrame();
  const total = t.duracion;

  // Momentos clave, anclados a las palabras de la voz (se escriben en el guion, en "momentos").
  const m = useMemo(() => {
    const r: Record<string, number> = {};
    for (const [k, v] of Object.entries(def.momentos as Record<string, Momento>)) r[k] = resolver(t, v);
    return r;
  }, [def, t]);
  const E = EDADES.map((e) => m[`e${e}`]);

  // Cuándo cae cada uno.
  const { muerte, rutas } = useMemo(() => {
    const mu = new Array(101).fill(Infinity);
    const ru: Record<number, number[]> = {};
    for (let e = 0; e < 8; e++) {
      const todos = Array.from({ length: 100 }, (_, k) => k + 1).filter((n) => ETAPA[n] === e && !Object.values(GAG).includes(n as never));
      if (e === 0) todos.forEach((n) => { mu[n] = Math.round(E[0] + (PX(n) / 1080) * 27 + semilla(`j${n}`) * 4); });
      else if (e === 1) todos.forEach((n) => { mu[n] = Math.round(E[1] + ((1080 - PX(n)) / 1080) * 23 + semilla(`j${n}`) * 4); });
      else if (e === 2) todos.forEach((n, k) => { mu[n] = Math.round(E[2] + (Math.hypot(PX(n) - 540, PY(n) - 930) / 640) * 9 + (k % 3)); });
      else {
        const paso = e === 3 ? 3.4 : e === 4 ? 4.6 : e === 5 ? 6 : e === 6 ? 8 : 17;
        ru[e] = recorrido(todos, e % 2);
        ru[e].forEach((n, k) => { mu[n] = Math.round(E[e] + k * paso); });
      }
    }
    mu[GAG.dientes] = m.dientes + 34; mu[GAG.pena] = m.pena + 34; mu[GAG.planeta] = m.planeta_golpe; mu[GAG.susto] = m.susto_bu + 13;
    return { muerte: mu as number[], rutas: ru };
  }, [m, E.join()]);

  const vuelta = m.vuelta; // todo renace para enlazar con el primer fotograma
  const renace = (n: number) => vuelta + 2 + Math.min(1, Math.hypot(PX(n) - PX(GANADOR), PY(n) - PY(GANADOR)) / 780) * Math.max(2, total - vuelta - 16);
  const fl = f >= vuelta ? f - total : f; // fase del baile: la misma al final que al principio

  const edad = f >= vuelta ? interpolate(f, [vuelta, vuelta + 10], [76, 0], clamp)
    : interpolate(f, [m.nacer, E[0] + 14, E[1] - 26, E[1] + 12, E[2] - 14, E[2] + 4, E[3], E[3] + 24, E[4], E[4] + 24, E[5], E[5] + 20, E[6], E[6] + 18, E[7] - 6, E[7] + 22], [0, 6, 9, 16, 19, 26, 28, 36, 38, 46, 48, 56, 58, 66, 68, 76], clamp);
  const vivos = f >= vuelta ? 100 : muerte.filter((x, n) => n > 0 && x > f).length;
  const noche = f >= vuelta ? interpolate(f, [vuelta, vuelta + 8], [1, 0], clamp) : interpolate(edad, [54, 74], [0, 1], clamp);

  // ---- Cámara
  const enfoca = (n: number, z: number, arriba = 0) => ({ x: PX(n), y: PY(n) - 60 - arriba / z, z });
  const LEJOS = { x: 540, y: 960, z: 1 };
  const cam = claves([
    { f: 0, ...LEJOS },
    { f: m.dientes - 7, ...LEJOS }, { f: m.dientes + 3, ...enfoca(GAG.dientes, 4.1) }, { f: m.pena - 6, ...enfoca(GAG.dientes, 4.4) },
    { f: m.pena + 3, ...enfoca(GAG.pena, 4.1) }, { f: m.planeta - 6, ...enfoca(GAG.pena, 4.4) },
    { f: m.planeta + 4, ...enfoca(GAG.planeta, 3.7, 130) }, { f: m.planeta_golpe + 22, ...enfoca(GAG.planeta, 3.9, 130) },
    { f: E[1] - 4, ...LEJOS }, { f: m.susto - 6, ...LEJOS }, { f: m.susto + 5, ...enfoca(GAG.susto, 3.9, 90) }, { f: m.susto_bu + 32, ...enfoca(GAG.susto, 4.1, 90) },
    { f: E[2] - 7, ...LEJOS }, { f: E[7] - 14, ...LEJOS }, { f: E[7] + 30, x: 560, y: 900, z: 1.12 },
    { f: m.ganador - 4, x: 580, y: 890, z: 1.18 }, { f: m.ganador + 14, x: PX(GANADOR) + 44, y: PY(GANADOR) - 70, z: 3.3 }, { f: vuelta, x: PX(GANADOR) + 44, y: PY(GANADOR) - 70, z: 3.5 },
    { f: Math.min(vuelta + 13, total - 5), ...LEJOS }, { f: total, ...LEJOS },
  ], f);
  let tiembla = 0;
  for (const [g, a] of [[m.planeta_golpe, 26], [m.susto_bu, 14], [E[2], 12], [E[0] + 6, 7], [E[1] + 6, 7]] as const) {
    const k = f - g;
    if (k >= 0 && k < 14) tiembla += a * (1 - k / 14);
  }
  const tx = Math.sin(f * 2.7) * tiembla, ty = Math.cos(f * 2.1) * tiembla;

  // ---- La Parca: por dónde pasa
  const pk: Clave[] = [
    { f: 0, x: 1330, y: 900, e: 1.3, g: 20 },
    { f: m.parca, x: 1330, y: 860, e: 1.3, g: 20 }, { f: m.parca + 14, x: 960, y: 800, e: 1.3, g: 12 }, { f: E[0] - 24, x: 950, y: 800, e: 1.3, g: 26 },
    { f: E[0] - 7, x: -260, y: 960, e: 1.75, g: 34 }, { f: E[0] + 31, x: 1420, y: 960, e: 1.75, g: -20 },
    { f: E[1] - 5, x: 1380, y: 1010, e: 1.75, g: 30 }, { f: E[1] + 27, x: -340, y: 1010, e: 1.75, g: -20 },
    { f: E[1] + 28, x: 1500, y: 1100, e: 0.5, g: 10 },
    { f: E[2] - 24, x: 540, y: 2300, e: 1.5, g: 10 }, { f: E[2] - 6, x: 540, y: 1180, e: 1.5, g: 8 }, { f: E[2] + 20, x: 540, y: 1180, e: 1.5, g: 8 }, { f: E[2] + 38, x: 1400, y: 900, e: 1.1, g: 20 },
  ];
  for (const e of [3, 4, 5, 6, 7]) {
    pk.push({ f: E[e] - 8, x: e % 2 ? 1250 : -170, y: 560, e: e === 7 ? 0.95 : 0.8, g: 24 });
    rutas[e].forEach((n) => pk.push({ f: muerte[n], x: PX(n) + (PX(n) > 760 ? -74 : 74), y: PY(n) + 6, e: e === 7 ? 0.8 : 0.72, g: -34 }));
    const ult = rutas[e][rutas[e].length - 1];
    if (e < 7) pk.push({ f: muerte[ult] + 14, x: e % 2 ? -260 : 1330, y: PY(ult) - 160, e: 0.8, g: 20 });
  }
  pk.push({ f: m.ganador - 6, x: PX(GANADOR) + 118, y: PY(GANADOR) + 6, e: 0.56, g: 22 }, { f: vuelta, x: PX(GANADOR) + 118, y: PY(GANADOR) + 6, e: 0.56, g: 14 }, { f: vuelta + 8, x: PX(GANADOR) + 640, y: PY(GANADOR) - 300, e: 0.56, g: 60 }, { f: total, x: 1330, y: 900, e: 1.3, g: 20 });
  pk.sort((a, b) => a.f - b.f);
  const p = claves(pk, f), pAntes = claves(pk, f - 2);
  const enGagSusto = f >= m.susto - 8 && f < m.susto_bu + 40;
  const barre = (f > E[0] - 8 && f < E[0] + 34) || (f > E[1] - 6 && f < E[1] + 30);
  const giraGuadana = barre ? Math.sin(f * 0.62) * 42 : 0;
  const parcaCerca = f >= m.parca && f < vuelta && p.x > -150 && p.x < 1230;
  const conGanador = f >= m.ganador - 6 && f < vuelta;
  const dirParca: 1 | -1 = f < E[0] - 10 ? -1 : f < E[0] + 32 ? 1 : f < E[1] + 28 ? -1 : conGanador ? -1 : pAntes.x > p.x + 1 ? -1 : 1;
  const caraParca: CaraParca = conGanador ? (f > m.ganador + 34 ? "aburrida" : "sorpresa") : f > E[2] - 8 && f < E[2] + 40 ? (f > E[2] + 4 ? "guino" : "sonrisa") : "sonrisa";
  const encogida = conGanador ? interpolate(f, [m.ganador + 34, m.ganador + 42], [0, 1], clamp) : 0;
  const chasquido = f > E[2] - 8 && f < E[2] + 24;

  // ---- Protagonistas de los primeros planos
  const gagActivo = f >= m.dientes - 6 && f < m.pena - 3 ? GAG.dientes : f >= m.pena - 3 && f < m.planeta - 3 ? GAG.pena : f >= m.planeta - 3 && f < E[1] - 12 ? GAG.planeta : f >= m.susto - 4 && f < E[2] - 14 ? GAG.susto : 0;
  const objetivo = gagActivo ? { x: PX(gagActivo), y: PY(gagActivo) - 60 } : parcaCerca ? { x: p.x, y: p.y - 200 * p.e } : null;

  const yos: [number, number, string][] = [[14, 5, "¡YO!"], [66, 16, "¡A MÍ!"], [39, 30, "¡YO!"], [83, 44, "¡AQUÍ!"], [28, 58, "¡YO!"], [71, 72, "¡YOOO!"]];

  const vivo = (n: number) => {
    const fase = (fl - FIL(n) * 1.6) * (Math.PI / 15);
    const bote = Math.abs(Math.sin(fase));
    const anciano = interpolate(edad, [44, 70], [0, 1], clamp);
    const hook = f < m.nacer || f >= vuelta;
    const pide = hook && semilla(`h${n}`) > 0.42;
    const dist = parcaCerca ? Math.hypot(PX(n) - p.x, PY(n) - 60 - (p.y - 150 * p.e)) : 9999;
    const asustado = (parcaCerca && dist < 300 + (barre ? 160 : 0)) || (gagActivo !== 0 && Math.abs(COL(n) - COL(gagActivo)) < 2 && Math.abs(FIL(n) - FIL(gagActivo)) < 3 && f > muerte[gagActivo] - 6);
    let mx = 0, my = 0;
    if (objetivo) {
      const dx = objetivo.x - PX(n), dy = objetivo.y - (PY(n) - 70), d = Math.hypot(dx, dy) || 1;
      mx = (dx / d) * 5; my = (dy / d) * 4;
    } else { mx = Math.sin(fl * 0.05 + n) * 2.4; }
    let cara: Cara = asustado ? "miedo" : objetivo && !gagActivo ? "arriba" : hook ? (pide ? "contento" : "feliz") : gagActivo ? "arriba" : "feliz";
    let brazos: [number, number] = pide ? [150 + Math.sin(fl * 0.8377 + n) * 16, 150 - Math.sin(fl * 0.8377 + n) * 16] : asustado ? [118, 118] : [24 + bote * 14, 24 + bote * 14];
    let dy = -bote * interpolate(anciano, [0, 1], [pide ? 15 : 8, 2.4]);
    let dx = asustado ? Math.sin(f * 2.4 + n) * 1.8 : 0;
    let giro = 0, sx = 1 + (1 - bote) * 0.035, sy = 1 - (1 - bote) * 0.045, palido = 0;
    let extra: React.ReactNode = null;

    if (n === GAG.dientes && f >= m.dientes - 10 && f < vuelta) {
      const k = f - m.dientes;
      cara = "dolor"; brazos = [22, 158]; dy = 0; dx = Math.sin(f * 1.9) * 1.6; mx = 0; my = 0;
      const late = 1 + 0.18 * Math.sin(f * 0.75);
      extra = (
        <g {...T}>
          <circle cx={21} cy={11} r={11 * late} fill="#F28B82" strokeWidth={3.6} />
          <path d="M -23 12 Q -27 -20 0 -28 Q 27 -20 26 8" fill="none" stroke={C.tinta} strokeWidth={11} /><path d="M -23 12 Q -27 -20 0 -28 Q 27 -20 26 8" fill="none" stroke="#fff" strokeWidth={5.6} />
          <path d="M 0 -28 q -13 -15 -15 -3 q 4 7 15 3 q 13 -15 15 -3 q -4 7 -15 3" fill="#fff" strokeWidth={3.4} />
          {k % 9 < 6 && [0, 1, 2].map((j) => <path key={j} d={`M ${36 + j * 2} ${4 + j * 8} l 9 ${-3 + j * 3}`} fill="none" stroke={C.rojo} strokeWidth={3.6} />)}
        </g>
      );
    }
    if (n === GAG.pena && f >= m.pena - 10 && f < vuelta) {
      cara = "llanto"; brazos = [30, 30]; dy = 0; dx = Math.sin(f * 1.3) * 1.2; mx = 0; my = 0; sy = 1 - interpolate(f, [m.pena + 14, m.pena + 34], [0, 0.22], clamp); sx = 1 + interpolate(f, [m.pena + 14, m.pena + 34], [0, 0.16], clamp);
      extra = (
        <g>
          {[-1, 1].map((s) => Array.from({ length: 6 }).map((_, j) => {
            const q = ((f * 1.0 + j * 2.5) % 15) / 15;
            return <ellipse key={`${s}${j}`} cx={s * (12 + q * 40)} cy={2 - Math.sin(q * Math.PI) * 24 + q * 56} rx={4} ry={5.4} fill="#6EC1F5" stroke={C.tinta} strokeWidth={2} />;
          }))}
          <g transform={`translate(0 -58) scale(${1 + 0.08 * Math.sin(f * 0.5)})`} {...T} strokeWidth={3.4}>
            <path d="M -2 17 L -20 -1 Q -25 -16 -12 -18 Q -4 -18 -2 -10 L -7 -2 L 1 4 Z" fill="#E5484D" transform="rotate(-9)" /><path d="M 3 17 L 21 -1 Q 26 -16 13 -18 Q 5 -18 3 -10 L -1 -2 L 6 4 Z" fill="#E5484D" transform="rotate(9)" />
          </g>
        </g>
      );
    }
    if (n === GAG.planeta && f >= m.planeta - 10 && f < vuelta) {
      const k = f - m.planeta_golpe;
      cara = k < -12 ? "feliz" : "susto"; mx = 0; my = k < -12 ? 0 : -5; brazos = k < -12 ? [30, 30] : [135, 135]; dy = k < -12 ? dy : 0;
    }
    if (n === GAG.susto && f >= m.susto - 10 && f < vuelta) {
      const k = f - m.susto_bu;
      cara = k < 0 ? "feliz" : "susto"; mx = 0; my = 0;
      if (k >= 0) { dy = -Math.sin(Math.min(1, k / 8) * Math.PI) * 34; brazos = [165, 165]; palido = Math.min(1, k / 6); sy = 1 + 0.16 * Math.exp(-k / 5); giro = k > 7 ? interpolate(k, [7, 13], [0, -88], { ...clamp, easing: Easing.in(Easing.quad) }) : 0; }
    }
    if (n === GANADOR && conGanador) {
      const k = f - m.ganador;
      const fiesta = k > 10;
      cara = fiesta ? "contento" : "feliz"; mx = 0; my = 0;
      brazos = fiesta ? [150 + Math.sin(f * 0.6) * 14, 28] : [24, 28];
      dy = fiesta ? -Math.abs(Math.sin(f * (Math.PI / 15))) * 12 : 0;
    }
    return <Mini key={n} n={n} f={fl} edad={edad} cara={cara} mx={mx} my={my} brazos={brazos} dy={dy} dx={dx} giro={giro} sx={sx} sy={sy} palido={palido}>{extra}</Mini>;
  };

  const celda = (n: number) => {
    if (f >= vuelta && muerte[n] < Infinity) {
      const k = f - renace(n);
      if (k < 0) return <Lapida key={n} n={n} k={99} noche={noche} f={f} />;
      return vivo(n);
    }
    const k = f - muerte[n];
    if (k < 0) return vivo(n);
    if (n === GAG.planeta && k < 20) {
      return <Mini key={n} n={n} f={f} edad={edad} cara="ko" brazos={[85, 85]} sx={1.5 - Math.exp(-k / 3) * 0.2 * Math.cos(k)} sy={0.34 + Math.exp(-k / 3) * 0.12 * Math.cos(k * 1.2)} pies={10} />;
    }
    if (n === GAG.susto && k < 9) return <Mini key={n} n={n} f={f} edad={edad} cara="susto" brazos={[165, 165]} giro={-88 + Math.sin(k) * 5 * (1 - k / 9)} palido={1} />;
    const retardo = n === GAG.planeta ? 20 : n === GAG.susto ? 9 : 0;
    return <Lapida key={n} n={n} k={k - 3 - retardo} noche={noche} f={f} />;
  };

  const desdeFantasma = (n: number) => muerte[n] + (n === GAG.planeta ? 12 : n === GAG.susto ? 5 : 1);

  // Planeta que cae sobre el 13
  const kp = f - m.planeta_golpe;
  const planeta = (() => {
    if (f < m.planeta - 4 || kp > 40) return null;
    const x0 = PX(GAG.planeta), y0 = PY(GAG.planeta);
    let x = x0, y: number, r = 0;
    if (kp <= 0) { const q = interpolate(f, [m.planeta_golpe - 14, m.planeta_golpe], [0, 1], clamp); y = y0 - 330 + 262 * q * q; r = -18 + q * 14; }
    else { const q = kp / 26; x = x0 + 150 * q; y = y0 - 68 - Math.abs(Math.sin(Math.min(1, q) * Math.PI * 1.5)) * 70 * (1 - q * 0.5); r = kp * 9; }
    return { x, y, r };
  })();

  const pulsoVivos = Math.max(0, ...muerte.map((x) => (f >= x && f < x + 6 ? 1 - (f - x) / 6 : 0)));
  const cuentaIdx = f >= m.uno ? 2 : f >= m.dos ? 1 : f >= m.tres ? 0 : -1;
  const kCuenta = cuentaIdx >= 0 ? f - [m.tres, m.dos, m.uno][cuentaIdx] : 0;
  const saleTitulo = f >= vuelta ? interpolate(f, [Math.min(vuelta + 5, total - 9), total - 2], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) }) : 1 - interpolate(f, [m.nacer - 5, m.nacer + 4], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const entraFichas = f >= vuelta ? interpolate(f, [vuelta, vuelta + 7], [1, 0], clamp) : spring({ frame: f - m.nacer - 1, fps: FPS, config: { stiffness: 190, damping: 17 } });
  const foco = interpolate(f, [m.ganador - 10, m.ganador + 6, vuelta - 1, vuelta + 4], [0, 1, 1, 0], clamp);

  // Pops: uno por muerte, agrupados para no saturar.
  const pops = useMemo(() => {
    const vistos = new Set<number>();
    return muerte.map((x, n) => ({ n, x })).filter(({ n, x }) => n > 0 && x < Infinity).sort((a, b) => a.x - b.x)
      .filter(({ x }) => { if (vistos.has(x)) return false; vistos.add(x); return true; });
  }, [muerte]);

  return (
    <AbsoluteFill style={{ background: "#8CC662" }}>
      <svg width={ANCHO} height={ALTO} viewBox={`0 0 ${ANCHO} ${ALTO}`} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${ANCHO / 2 + tx} ${ALTO / 2 + ty}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
          <Escenario f={fl} edad={edad} noche={noche} />
          {/* de noche solo se oscurece el prado: los que siguen vivos brillan y se encuentran a la primera */}
          {noche > 0.02 && (
            <>
              <defs><radialGradient id="halo"><stop offset="0" stopColor="#FFE9A8" stopOpacity={0.85} /><stop offset="1" stopColor="#FFE9A8" stopOpacity={0} /></radialGradient></defs>
              <rect x={-400} y={HORIZONTE - 160} width={1880} height={2100} fill="#0C1440" opacity={0.3 * noche} />
              {muerte.map((x, n) => n > 0 && x > f ? <circle key={n} cx={PX(n)} cy={PY(n) - 56} r={104 + Math.sin(f * 0.2 + n) * 5} fill="url(#halo)" opacity={noche * 0.75} /> : null)}
            </>
          )}
          {Array.from({ length: 10 }).map((_, fila) => (
            <g key={fila}>
              {fila === FIL(GAG.susto) && enGagSusto && (() => {
                const alza = interpolate(f, [m.susto_bu - 12, m.susto_bu - 1, m.susto_bu + 26, m.susto_bu + 34], [0, 1, 1, 0], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
                return <Parca x={PX(GAG.susto) + 34} y={PY(GAG.susto) + 50 - alza * 62} e={0.42 * Math.max(0.01, alza)} f={f} guadana={18} dir={-1} cara="sonrisa" mx={-2} my={4} />;
              })()}
              {Array.from({ length: 10 }).map((__, c) => celda(fila * 10 + c + 1))}
              {fila === FIL(GAG.pena) && f > m.pena + 4 && f < muerte[GAG.pena] + 30 && (
                <ellipse cx={PX(GAG.pena)} cy={PY(GAG.pena) + 3} rx={interpolate(f, [m.pena + 4, m.pena + 34, m.pena + 64], [10, 62, 30], clamp)} ry={interpolate(f, [m.pena + 4, m.pena + 34, m.pena + 64], [3, 14, 4], clamp)} fill="#6EC1F5" stroke={C.tinta} strokeWidth={3} opacity={interpolate(f, [m.pena + 52, m.pena + 64], [0.9, 0], clamp)} />
              )}
            </g>
          ))}
          {f < vuelta && muerte.map((x, n) => n > 0 && x < Infinity ? <Nube key={n} n={n} k={f - x - (n === GAG.planeta ? 20 : n === GAG.susto ? 9 : 0)} /> : null)}
          {f < vuelta && muerte.map((_, n) => n > 0 ? <Fantasma key={n} n={n} k={f - desdeFantasma(n)} /> : null)}
          {f >= vuelta && Array.from({ length: 100 }).map((_, k) => <Nube key={k} n={k + 1} k={Math.floor(f - renace(k + 1))} />)}
          {/* diente que sale volando */}
          {f >= m.dientes + 24 && f < m.dientes + 48 && (() => {
            const k = f - m.dientes - 24;
            return <g transform={`translate(${PX(GAG.dientes) + 16 + k * 3.4} ${PY(GAG.dientes) - 66 - k * 6.6 + k * k * 0.34}) rotate(${k * 26})`} {...T} strokeWidth={2.6}><path d="M -8 -9 Q 0 -5 8 -9 Q 12 0 7 11 Q 4 13 3 4 Q 0 0 -3 4 Q -4 13 -7 11 Q -12 0 -8 -9 Z" fill="#fff" /></g>;
          })()}
          {planeta && (
            <g transform={`translate(${planeta.x} ${planeta.y}) rotate(${planeta.r})`} {...T} strokeWidth={4}>
              <path d="M -58 10 A 58 15 0 0 1 58 -10" fill="none" stroke={C.tinta} strokeWidth={13} transform="rotate(-6)" /><path d="M -58 10 A 58 15 0 0 1 58 -10" fill="none" stroke="#F7D774" strokeWidth={6} transform="rotate(-6)" />
              <circle r={36} fill="#E98A4B" /><path d="M -33 -13 Q 0 -4 33 -13 M -35 5 Q 0 15 35 5" fill="none" stroke="#C9682E" strokeWidth={7} />
              <circle r={36} fill="none" />
              <path d="M -58 10 A 58 15 0 0 0 58 -10" fill="none" stroke={C.tinta} strokeWidth={13} transform="rotate(-6)" /><path d="M -58 10 A 58 15 0 0 0 58 -10" fill="none" stroke="#F7D774" strokeWidth={6} transform="rotate(-6)" />
              <circle cx={-11} cy={-9} r={4.6} fill={C.tinta} /><circle cx={11} cy={-9} r={4.6} fill={C.tinta} /><path d="M -6 -1 q 6 6 12 0" fill="none" strokeWidth={3.6} />
            </g>
          )}
          {/* sombra del planeta, que crece antes del golpe */}
          {f > m.planeta_golpe - 26 && kp < 0 && <ellipse cx={PX(GAG.planeta)} cy={PY(GAG.planeta) + 4} rx={interpolate(kp, [-26, 0], [6, 52], clamp)} ry={interpolate(kp, [-26, 0], [2, 12], clamp)} fill={C.tinta} opacity={0.32} />}
          {kp >= 0 && kp < 20 && Array.from({ length: 5 }).map((_, k) => {
            const a = k * 1.257 + f * 0.24;
            return <path key={k} transform={`translate(${PX(GAG.planeta) + Math.cos(a) * 46} ${PY(GAG.planeta) - 46 + Math.sin(a) * 11}) scale(0.8)`} d="M 0 -11 L 3 -3 L 11 -3 L 5 3 L 7 11 L 0 6 L -7 11 L -5 3 L -11 -3 L -3 -3 Z" fill="#FFD43B" {...T} strokeWidth={2.6} />;
          })}
          {f < m.nacer && yos.map(([n, en, tx2]) => <Bocadillo key={n} n={n} k={f - en} texto={tx2} />)}
          {foco > 0.01 && (
            <>
              <defs><radialGradient id="foco" gradientUnits="userSpaceOnUse" cx={PX(GANADOR) + 40} cy={PY(GANADOR) - 60} r={330}><stop offset="0.42" stopColor="#0C1440" stopOpacity={0} /><stop offset="1" stopColor="#0C1440" stopOpacity={0.8} /></radialGradient></defs>
              <rect x={-400} y={-600} width={1880} height={2900} fill="url(#foco)" opacity={foco} />
            </>
          )}
          {/* la Parca, con estela cuando va rápido */}
          {f >= m.parca && !enGagSusto && [6, 4, 2, 0].map((atras) => {
            const q = atras ? claves(pk, f - atras) : p;
            if (atras && Math.hypot(q.x - p.x, q.y - p.y) < 26 * atras) return null;
            return <Parca key={atras} x={q.x} y={q.y} e={q.e} f={f - atras} guadana={q.g + giraGuadana} dir={dirParca} cara={caraParca} opacidad={atras ? 0.13 : 1}
              mx={chasquido || conGanador ? (conGanador && f < m.ganador + 34 ? 3 : 0) : 2.5} my={conGanador && f < m.ganador + 34 ? 4 : 1} inclina={atras || !barre ? 0 : dirParca * 9} encoge={encogida} reloj={chasquido ? interpolate(f, [E[2] - 8, E[2] - 2], [0, 1], clamp) : 0} />;
          })}
          {conGanador && f > m.ganador + 8 && Array.from({ length: 26 }).map((_, k) => {
            const q = f - m.ganador - 8 - semilla(`cr${k}`) * 6;
            if (q < 0) return null;
            const a = -Math.PI * (0.12 + semilla(`ca${k}`) * 0.76), v = 7 + semilla(`cv${k}`) * 7;
            return <rect key={k} x={-3.4} y={-2.2} width={6.8} height={4.4} fill={TELAS[k % 10]} transform={`translate(${PX(GANADOR) + Math.cos(a) * v * q * 0.62} ${PY(GANADOR) - 60 + Math.sin(a) * v * q + 0.24 * q * q}) rotate(${q * 17 + k * 40})`} />;
          })}
        </g>
      </svg>

      {/* rótulos fijos */}
      <Ficha x={278} titulo="EDAD" valor={String(Math.round(edad))} color={C.azul} latido={0} entra={entraFichas} />
      <Ficha x={802} titulo="VIVOS" valor={String(vivos)} color={C.rojo} latido={pulsoVivos} entra={entraFichas} />
      {f >= m.nacer && f < vuelta && (
        <div style={{ position: "absolute", left: 540, top: 318, transform: `translate(-50%, 0)`, opacity: entraFichas * interpolate(f, [m.dientes - 10, m.dientes - 4], [1, 0], clamp), fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 30, color: C.papelClaro, background: C.tinta, borderRadius: 30, padding: "6px 24px", whiteSpace: "nowrap" }}>
          LONDRES · tabla de vida de John Graunt, 1662
        </div>
      )}
      {(f < m.nacer + 5 || f >= vuelta) && <Titulo y={(1 - saleTitulo) * -460} s={1 + 0.02 * Math.sin((fl * Math.PI) / 7.5)} cuenta={f < m.nacer && cuentaIdx >= 0 ? ["3", "2", "1"][cuentaIdx] : null} pulso={1 + 0.5 * Math.exp(-kCuenta / 3)} />}
      <Cartel f={f} desde={m.dientes + 2} hasta={m.pena - 3} titulo="DIENTES" pie="470 muertos en 1632" />
      <Cartel f={f} desde={m.pena + 3} hasta={m.planeta - 3} titulo="PENA" pie="11 muertos en 1632" />
      <Cartel f={f} desde={m.planeta_golpe + 2} hasta={m.planeta_golpe + 24} titulo="UN PLANETA" pie="13 muertos en 1632" />
      <Cartel f={f} desde={m.susto_bu + 2} hasta={E[2] - 9} titulo="UN SUSTO" pie="1 muerto en 1632" />
      <Cartel f={f} desde={m.ganador + 9} hasta={vuelta} titulo="EL 47" pie="1 de cada 100 llegaba a los 76" />
      {f >= m.susto_bu && f < m.susto_bu + 12 && <div style={{ position: "absolute", left: 760, top: 720, transform: `translate(-50%,-50%) rotate(-8deg) scale(${1.25 - Math.exp(-(f - m.susto_bu) / 2) * 0.8})`, fontFamily: FUENTE_TITULO, fontSize: 210, color: "#FFD43B", WebkitTextStroke: `26px ${C.tinta}`, paintOrder: "stroke fill" }}>¡BU!</div>}
      {f >= m.planeta_golpe && f < m.planeta_golpe + 3 && <AbsoluteFill style={{ background: "#fff", opacity: 0.6 - (f - m.planeta_golpe) * 0.2 }} />}
      {f >= E[2] && f < E[2] + 5 && <AbsoluteFill style={{ background: "#fff", opacity: 0.55 - (f - E[2]) * 0.11 }} />}
      {f >= vuelta && f < vuelta + 6 && <AbsoluteFill style={{ background: "#FFF6D6", opacity: 0.75 - (f - vuelta) * 0.125 }} />}

      {/* sonido */}
      {(["tres", "dos", "uno"] as const).map((k) => <Sfx key={k} src="cien_tic" en={m[k]} vol={0.55} />)}
      <Sfx src="cien_parca" en={m.parca} vol={0.4} />
      <Sfx src="zas" en={E[0] - 5} vol={0.4} /><Sfx src="zas" en={E[1] - 4} vol={0.4} />
      {pops.map(({ n, x }, k) => <Sfx key={n} src={`cien_pop${k % 6}`} en={x} vol={ETAPA[n] < 2 ? 0.26 : 0.42} />)}
      {[m.dientes, m.pena, m.planeta, m.susto].map((x) => <Sfx key={x} src="whoosh" en={x - 6} vol={0.3} />)}
      <Sfx src="cien_diente" en={m.dientes + 24} vol={0.5} />
      <Sfx src="cien_llanto" en={m.pena + 2} vol={0.3} />
      <Sfx src="cien_caida" en={m.planeta_golpe - 24} vol={0.32} /><Sfx src="cien_bonk" en={m.planeta_golpe} vol={0.7} />
      <Sfx src="cien_bu" en={m.susto_bu} vol={0.55} /><Sfx src="golpe" en={m.susto_bu + 13} vol={0.35} />
      <Sfx src="cien_chasquido" en={E[2] - 1} vol={0.7} />
      <Sfx src="cien_victoria" en={m.ganador + 8} vol={0.4} />
      <Sfx src="cien_renacer" en={vuelta} vol={0.45} />
    </AbsoluteFill>
  );
};
