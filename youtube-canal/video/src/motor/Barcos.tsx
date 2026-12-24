import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, interpolateColors, spring, useCurrentFrame } from "remotion";
import { Cara, Cartel, Clave, Ficha, Gorro, Rostro, Titulo, claves } from "./Cien";
import { Sfx } from "./Piezas";
import { ALTO, ANCHO, C, FPS, FUENTE_TEXTO, FUENTE_TITULO, clamp, semilla } from "./tema";
import { Momento, resolver, useEscena } from "./tipos";

/**
 * «Elige un barco»: las cinco naves de Magallanes navegan a la vez, cada una en su carril, y van
 * cayendo como cayeron de verdad. Plano secuencia en bucle, igual que «Elige un muñequito» (Cien.tsx).
 */

interface Nave { n: number; nombre: string; color: string; claro: string; x: number; y: number; e: number; gorros: [number, number, number]; fin: string }
const NAVES: Nave[] = [
  { n: 1, nombre: "TRINIDAD", color: "#E5484D", claro: "#FFD9D6", x: 318, y: 732, e: 1, gorros: [5, 4, 8], fin: "CAPTURADO" },
  { n: 2, nombre: "SAN ANTONIO", color: "#F2A91E", claro: "#FFEDC4", x: 752, y: 890, e: 1.04, gorros: [0, 8, 6], fin: "SE FUE" },
  { n: 3, nombre: "CONCEPCIÓN", color: "#3FA65A", claro: "#D5F2DA", x: 318, y: 1062, e: 0.98, gorros: [5, 4, 2], fin: "QUEMADO" },
  { n: 4, nombre: "VICTORIA", color: "#3B82D6", claro: "#D6E8FF", x: 752, y: 1232, e: 0.96, gorros: [0, 8, 4], fin: "" },
  { n: 5, nombre: "SANTIAGO", color: "#8B5CC7", claro: "#EADCFB", x: 318, y: 1398, e: 0.84, gorros: [5, 6, 8], fin: "HUNDIDO" },
];
const HORIZONTE = 440;
const T = { stroke: C.tinta, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const MADERA = "#A5683A";

// ---------------------------------------------------------------- Gente
interface MarineroProps { x: number; y: number; gorro: number; id: number; f: number; cara: Cara; mx?: number; my?: number; brazos?: [number, number]; ropa: string; barba?: string; palido?: number; children?: React.ReactNode }
/** Medio cuerpo asomado a la borda. Origen en el centro de la cabeza. */
const Marinero: React.FC<MarineroProps> = ({ x, y, gorro, id, f, cara, mx = 0, my = 0, brazos = [20, 20], ropa, barba, palido = 0, children }) => {
  const mano = (s: 1 | -1, a: number) => `L ${s * (17 + Math.sin((a * Math.PI) / 180) * 26)} ${30 + Math.cos((a * Math.PI) / 180) * 26}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -15 22 Q 0 18 15 22 L 22 64 L -22 64 Z" fill={ropa} {...T} strokeWidth={4.4} />
      <path d={`M -14 30 ${mano(-1, brazos[0])} M 14 30 ${mano(1, brazos[1])}`} fill="none" {...T} strokeWidth={5.6} />
      <Gorro tipo={gorro} n={id} canas={0} detras />
      <circle r={25} fill={interpolateColors(palido, [0, 1], [C.piel, "#DDE8C4"])} stroke={C.tinta} strokeWidth={4.8} />
      {barba && <path d="M -22 8 Q -20 34 0 37 Q 20 34 22 8 Q 12 6 6 8 Q 0 5 -6 8 Q -12 6 -22 8 Z" fill={barba} {...T} strokeWidth={3.6} />}
      <Rostro cara={cara} mx={mx} my={my} parpado={(f + id * 17) % 80 < 4 && f > 4 ? 0.15 : 1} bebe={0} f={f} />
      <Gorro tipo={gorro} n={id} canas={0} />
      {children}
    </g>
  );
};

// ---------------------------------------------------------------- Barco
interface BarcoProps { nave: Nave; f: number; gente: React.ReactNode; roto?: number; quemado?: number; flecha?: number; viejo?: number }
/** Origen en la línea de flotación; mira a la derecha. Mide unos 400×330. */
const Casco: React.FC<BarcoProps> = ({ nave, f, gente, quemado = 0, viejo = 0 }) => {
  const viento = Math.sin(f * 0.13 + nave.n) * 5;
  const madera = interpolateColors(quemado, [0, 1], [MADERA, "#4A3428"]);
  const vela = interpolateColors(quemado, [0, 1], [nave.color, "#5B4A3E"]);
  const crema = interpolateColors(quemado, [0, 1], ["#FFF6E0", "#8D7B66"]);
  return (
    <g>
      <g {...T}>
        {/* palos */}
        <path d="M 0 -50 L 0 -318 M 112 -80 L 112 -232 M -122 -110 L -122 -236 M 168 -92 L 232 -136" stroke={C.tinta} strokeWidth={17} />
        <path d="M 0 -50 L 0 -318 M 112 -80 L 112 -232 M -122 -110 L -122 -236 M 168 -92 L 232 -136" stroke="#8A5A34" strokeWidth={8} />
        {/* banderín */}
        <path d={`M 2 -318 Q -30 ${-330 + viento} -62 ${-314 + viento * 1.6} Q -30 ${-306 + viento} 2 -294 Z`} fill={nave.color} strokeWidth={5} />
        {/* velas pequeñas */}
        <path d={`M 74 -222 Q 112 -230 150 -222 Q ${166 + viento} -176 146 -132 Q 112 -124 80 -132 Q ${92 + viento} -176 74 -222 Z`} fill={crema} strokeWidth={6.5} />
        <path d="M 112 -205 L 112 -145 M 88 -178 L 142 -178" stroke={nave.color} strokeWidth={12} opacity={1 - quemado} strokeLinecap="butt" />
        <path d={`M -122 -232 Q ${-160 + viento} -190 -172 -140 L -84 -146 Q ${-92 + viento} -196 -122 -232 Z`} fill={crema} strokeWidth={6.5} />
        {/* vela mayor con el número */}
        <path d={`M -92 -300 Q 0 -312 92 -300 Q ${124 + viento} -214 84 -124 Q 0 -104 -84 -124 Q ${-52 + viento} -214 -92 -300 Z`} fill={vela} strokeWidth={8} />
        <path d={`M -84 -286 Q -20 -296 40 -294`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.35} />
        {viejo > 0 && (
          <g opacity={viejo}>
            <path d="M -66 -268 l 34 4 l -4 34 l -34 -5 Z" fill="#F7E8C4" strokeWidth={4} /><path d="M 58 -164 l 28 -4 l 2 30 l -28 3 Z" fill="#F2B7A0" strokeWidth={4} />
            <path d="M -70 -258 l 6 1 M -58 -238 l 6 1 M 64 -158 l 7 -1 M 70 -146 l 7 -1" strokeWidth={3} />
            <path d="M 70 -282 q 12 10 6 26 q 14 -6 16 -22 Z" fill="#17324F" strokeWidth={3.6} />
          </g>
        )}
        <text x={6 + viento * 0.5} y={-160} textAnchor="middle" fontFamily={FUENTE_TITULO} fontSize={146} fill="#fff" stroke={C.tinta} strokeWidth={20} paintOrder="stroke">{nave.n}</text>
      </g>
      {gente}
      {/* casco */}
      <g {...T}>
        <path d="M -186 -128 L -92 -120 L -86 -74 Q 0 -56 82 -74 L 90 -104 L 182 -98 Q 172 -24 118 26 L -128 26 Q -178 -30 -186 -128 Z" fill={madera} strokeWidth={8} />
        <path d="M -180 -96 L -90 -88 L -82 -48 Q 0 -30 80 -48 L 92 -74 L 176 -70" fill="none" stroke={C.tinta} strokeWidth={19} /><path d="M -180 -96 L -90 -88 L -82 -48 Q 0 -30 80 -48 L 92 -74 L 176 -70" fill="none" stroke={vela} strokeWidth={10} />
        <path d="M -160 -40 Q 0 14 158 -34" fill="none" stroke="#7A4A28" strokeWidth={4} opacity={0.6} />
        {[-140, 134].map((x) => <circle key={x} cx={x} cy={-52} r={9} fill="#2B1D14" strokeWidth={4} />)}
      </g>
      <text x={-2} y={-8} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={900} fontSize={29} letterSpacing={1} fill="#FFF3D6" stroke="#3A2415" strokeWidth={5} paintOrder="stroke">{nave.nombre}</text>
    </g>
  );
};

/** Barril con banderita: señala el sitio del barco perdido, para que cada uno sepa qué fue del suyo. */
const Barril: React.FC<{ nave: Nave; f: number; k: number }> = ({ nave, f, k }) => {
  if (k < 0) return null;
  const s = spring({ frame: k, fps: FPS, config: { stiffness: 200, damping: 12 } });
  const y = nave.y + (nave.n === 2 ? -66 : nave.n === 5 ? -56 : 0) + (1 - s) * 90 + Math.sin(f * 0.11 + nave.n) * 7;
  return (
    <g transform={`translate(${nave.x} ${y}) rotate(${Math.sin(f * 0.08 + nave.n) * 6})`} opacity={Math.min(1, k / 4)}>
      <path d="M 0 -30 L 0 -132" stroke={C.tinta} strokeWidth={14} strokeLinecap="round" /><path d="M 0 -30 L 0 -132" stroke="#C9935F" strokeWidth={6} strokeLinecap="round" />
      <path d={`M 2 -134 Q 40 ${-146 + Math.sin(f * 0.2) * 5} 80 ${-132 + Math.sin(f * 0.2) * 5} L 80 ${-76 + Math.sin(f * 0.2) * 5} Q 40 ${-90 + Math.sin(f * 0.2) * 5} 2 -78 Z`} fill={nave.color} {...T} strokeWidth={6} />
      <text x={41} y={-90 + Math.sin(f * 0.2) * 4} textAnchor="middle" fontFamily={FUENTE_TITULO} fontSize={46} fill="#fff" stroke={C.tinta} strokeWidth={9} paintOrder="stroke">{nave.n}</text>
      <path d="M -34 -36 Q 0 -46 34 -36 Q 44 -8 34 20 L -34 20 Q -44 -8 -34 -36 Z" fill="#B9773F" {...T} strokeWidth={6} /><path d="M -39 -20 Q 0 -30 39 -20 M -40 4 Q 0 -4 40 4" fill="none" stroke={C.tinta} strokeWidth={5} />
      <g transform="translate(0 46)"><rect x={-96} y={-20} width={192} height={42} rx={21} fill={C.tinta} /><text y={11} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={900} fontSize={28} fill="#fff" letterSpacing={0.5}>{nave.fin}</text></g>
    </g>
  );
};

// ---------------------------------------------------------------- Paisajes (sobre el horizonte, y = 0)
const Sevilla: React.FC<{ noche: number }> = ({ noche }) => {
  const luz = (k: number) => <rect key={k} x={-500 + k * 62 + semilla(`sv${k}`) * 20} y={-30 - semilla(`sw${k}`) * 26} width={9} height={13} fill="#FFD76A" opacity={noche} />;
  return (
    <g {...T} strokeWidth={5}>
      <path d="M -560 10 L -560 -46 L -500 -64 L -440 -46 L -440 -62 L -380 -80 L -320 -58 L -250 -58 L -250 -40 L -120 -52 L -60 -72 L 0 -52 L 60 -44 L 130 -66 L 190 -46 L 300 -52 L 360 -76 L 430 -52 L 560 -44 L 560 10 Z" fill="#F3D3A2" />
      <path d="M -508 -62 L -440 -46 M -380 -80 L -320 -58 M -60 -72 L 0 -52 M 130 -66 L 190 -46 M 360 -76 L 430 -52" stroke="#C4623B" strokeWidth={9} />
      {/* Giralda (con su remate de entonces, sin el Giraldillo) */}
      <path d="M -226 6 L -226 -170 L -162 -170 L -162 6 Z" fill="#E9B97C" /><path d="M -216 -170 L -216 -204 L -172 -204 L -172 -170 Z" fill="#F3D3A2" /><path d="M -194 -204 L -194 -232 M -202 -222 L -186 -222" strokeWidth={6} />
      {[-150, -112, -74, -36].map((y) => <path key={y} d={`M -204 ${y + 20} L -204 ${y} Q -194 ${y - 10} -184 ${y} L -184 ${y + 20} Z`} fill="#8A5A34" strokeWidth={3} />)}
      {/* Torre del Oro */}
      <path d="M 210 12 L 210 -112 L 220 -112 L 220 -126 L 234 -126 L 234 -112 L 250 -112 L 250 -126 L 266 -126 L 266 -112 L 282 -112 L 282 -126 L 296 -126 L 296 -112 L 306 -112 L 306 12 Z" fill="#F0C35A" />
      <path d="M 236 -126 L 236 -166 L 280 -166 L 280 -126 Z" fill="#F0C35A" /><path d="M 232 -166 Q 258 -196 284 -166 Z" fill="#E0A63A" />
      <path d="M 234 -76 L 234 -92 Q 242 -100 250 -92 L 250 -76 Z M 266 -76 L 266 -92 Q 274 -100 282 -92 L 282 -76 Z" fill="#8A5A34" strokeWidth={3} />
      {noche > 0.05 && Array.from({ length: 17 }).map((_, k) => luz(k))}
    </g>
  );
};
const Pinguino: React.FC<{ x: number; y: number; f: number; k: number }> = ({ x, y, f, k }) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(f * 0.2 + k * 1.7)) * 10}) scale(${k % 2 ? 1.05 : 0.88})`} {...T} strokeWidth={4}>
    <path d={`M -16 -34 l -13 ${20 + Math.sin(f * 0.5 + k) * 8} M 16 -34 l 13 ${20 + Math.cos(f * 0.5 + k) * 8}`} strokeWidth={9} /><ellipse cx={0} cy={-28} rx={19} ry={29} fill="#2B2B38" /><ellipse cx={0} cy={-22} rx={12} ry={21} fill="#fff" strokeWidth={0} />
    <circle cx={-6} cy={-46} r={3} fill="#fff" strokeWidth={0} /><circle cx={6} cy={-46} r={3} fill="#fff" strokeWidth={0} /><path d="M -5 -40 L 5 -40 L 0 -33 Z" fill="#F0813A" strokeWidth={2.4} /><path d="M -10 0 l -5 0 M 10 0 l 5 0" stroke="#F0813A" strokeWidth={6} />
  </g>
);
const Patagonia: React.FC<{ f: number }> = ({ f }) => (
  <g {...T} strokeWidth={6}>
    <path d="M -700 12 L -560 -96 L -470 -40 L -340 -176 L -230 -60 L -130 -128 L -20 -30 L 110 -196 L 240 -70 L 330 -140 L 460 -30 L 560 -90 L 700 12 Z" fill="#7F93AD" />
    <path d="M -384 -130 L -340 -176 L -296 -130 L -318 -118 L -340 -134 L -362 -116 Z M 64 -140 L 110 -196 L 158 -146 L 134 -128 L 112 -148 L 88 -124 Z M -164 -104 L -130 -128 L -98 -98 L -130 -92 Z M 300 -118 L 330 -140 L 364 -112 L 332 -104 Z M -590 -72 L -560 -96 L -528 -76 L -558 -68 Z" fill="#fff" strokeWidth={4} />
    <path d="M -700 16 Q -520 -26 -330 -4 Q -120 -30 60 -6 Q 260 -30 460 -4 Q 600 -20 700 16 Z" fill="#E8F1F7" />
    {[-260, -196, -140, 210, 268].map((x, k) => <Pinguino key={x} x={x} y={2} f={f} k={k} />)}
  </g>
);
const Palmera: React.FC<{ x: number; y: number; e: number; f: number }> = ({ x, y, e, f }) => (
  <g transform={`translate(${x} ${y}) scale(${e}) rotate(${Math.sin(f * 0.07 + x) * 3})`} {...T} strokeWidth={5}>
    <path d="M 0 0 Q 10 -50 -4 -98" stroke={C.tinta} strokeWidth={17} fill="none" /><path d="M 0 0 Q 10 -50 -4 -98" stroke="#A66E3C" strokeWidth={8} fill="none" />
    {[-150, -112, -68, -26, 10].map((a) => <path key={a} d="M 0 0 Q 34 -24 74 4 Q 36 -4 0 0 Z" fill="#3FA65A" transform={`translate(-4 -98) rotate(${a})`} />)}
  </g>
);
const Isla: React.FC<{ f: number; volcan?: boolean }> = ({ f, volcan }) => (
  <g {...T} strokeWidth={6}>
    {volcan
      ? <><path d="M -420 12 L -250 -150 L -200 -150 L -40 12 Z" fill="#4E8A5A" /><path d="M -80 12 L 110 -190 L 170 -190 L 380 12 Z" fill="#3F7A55" />{[0, 1, 2, 3].map((j) => { const q = ((f + j * 22) % 88) / 88; return <circle key={j} cx={140 + q * 60} cy={-200 - q * 90} r={14 + q * 26} fill="#fff" strokeWidth={0} opacity={0.75 * (1 - q)} />; })}</>
      : <><path d="M -480 12 Q -360 -120 -210 -70 Q -80 -176 90 -80 Q 240 -130 460 12 Z" fill="#5DB36A" /><path d="M -480 14 Q 0 -30 460 14 Z" fill="#F7DFA0" /></>}
    {(volcan ? [-300, -20, 300] : [-330, -190, -40, 120, 250]).map((x, k) => <Palmera key={x} x={x} y={2} e={0.85 + (k % 3) * 0.16} f={f} />)}
  </g>
);

// ---------------------------------------------------------------- Menú del Pacífico
const Galleta: React.FC<{ f: number }> = ({ f }) => (
  <g {...T} strokeWidth={4}><circle r={24} fill="#D9A45B" />{[[-9, -8], [8, -10], [0, 5], [-12, 8], [12, 8]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={2.4} fill={C.tinta} strokeWidth={0} />)}
    {[[14, -14, 1], [-18, 2, -1], [10, 18, 1]].map(([x, y, s], k) => <path key={k} d={`M ${x} ${y} q ${s * 6} ${-8 + Math.sin(f * 0.5 + k) * 4} ${s * 12} -2 q ${s * 5} ${5 + Math.cos(f * 0.5 + k) * 4} ${s * 11} 0`} fill="none" stroke={C.tinta} strokeWidth={10} />)}
    {[[14, -14, 1], [-18, 2, -1], [10, 18, 1]].map(([x, y, s], k) => <path key={`c${k}`} d={`M ${x} ${y} q ${s * 6} ${-8 + Math.sin(f * 0.5 + k) * 4} ${s * 12} -2 q ${s * 5} ${5 + Math.cos(f * 0.5 + k) * 4} ${s * 11} 0`} fill="none" stroke="#F6EBC8" strokeWidth={5.5} />)}
  </g>
);
const Bota: React.FC = () => (
  <g {...T} strokeWidth={4.4}><path d="M -16 -30 L 10 -30 L 10 2 Q 32 4 32 22 L -16 22 Z" fill="#8A5A34" /><path d="M -18 -30 L 12 -30 L 12 -20 L -18 -20 Z" fill="#A66E3C" /><path d="M -16 22 L 32 22" strokeWidth={8} /><path d="M 26 4 q -11 -1 -9 9 q 3 5 14 5 Z" fill="#FFF6E0" strokeWidth={3} /></g>
);
const Rata: React.FC<{ f: number }> = ({ f }) => (
  <g {...T} strokeWidth={4}><ellipse cx={0} cy={18} rx={42} ry={9} fill="#E6EEF2" /><path d={`M -26 6 Q -46 ${2 + Math.sin(f * 0.4) * 8} -52 -16`} fill="none" stroke="#E8A0A0" strokeWidth={6} /><path d="M -28 12 Q -26 -18 6 -16 Q 26 -14 36 6 Q 32 14 18 14 L -22 14 Z" fill="#9AA0AB" /><circle cx={4} cy={-18} r={9} fill="#E8B7B7" /><circle cx={18} cy={-15} r={7} fill="#E8B7B7" /><circle cx={19} cy={-2} r={5.4} fill="#fff" strokeWidth={2.4} /><circle cx={20 + Math.sin(f * 0.6)} cy={-2} r={2.2} fill={C.tinta} strokeWidth={0} /><circle cx={36} cy={6} r={3.6} fill="#E5484D" strokeWidth={2} /></g>
);

const Llama: React.FC<{ x: number; y: number; e: number; f: number; k: number }> = ({ x, y, e, f, k }) => {
  const a = 1 + 0.2 * Math.sin(f * 0.9 + k * 2), b = Math.sin(f * 0.7 + k) * 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${e} ${e * a})`} {...T}>
      <path d={`M -30 0 Q -44 -40 ${-14 + b} -66 Q -10 -46 ${2 + b} -98 Q 26 -62 22 -44 Q 34 -52 ${32 + b * 0.5} -66 Q 48 -30 30 0 Z`} fill="#F0701F" strokeWidth={6} />
      <path d={`M -16 0 Q -22 -26 ${-4 + b * 0.5} -46 Q 10 -34 14 -24 Q 20 -14 14 0 Z`} fill="#FFD43B" strokeWidth={0} />
    </g>
  );
};

const Fantasmita: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  if (k < 0 || k > 46) return null;
  const p = k / 46;
  return (
    <g transform={`translate(${x + Math.sin(k * 0.22) * 12} ${y - Easing.out(Easing.quad)(p) * 105})`} opacity={interpolate(p, [0, 0.6, 1], [1, 0.95, 0], clamp)}>
      <g {...T} strokeWidth={3.4} fill="#fff"><path d="M -18 0 q -22 -18 -28 2 q 12 12 28 8 Z" transform={`rotate(${Math.sin(k * 0.9) * 20} -18 0)`} /><path d="M 18 0 q 22 -18 28 2 q -12 12 -28 8 Z" transform={`rotate(${-Math.sin(k * 0.9) * 20} 18 0)`} /><path d="M -22 0 C -22 -34 22 -34 22 0 L 22 26 q -5.5 9 -11 0 q -5.5 9 -11 0 q -5.5 9 -11 0 q -5.5 9 -11 0 Z" /></g>
      <circle cx={-8} cy={-4} r={3.2} fill={C.tinta} /><circle cx={8} cy={-4} r={3.2} fill={C.tinta} /><path d="M -5 8 q 5 -5 10 0" fill="none" {...T} strokeWidth={3} />
      <path d="M -13 12 Q -10 24 0 26 Q 10 24 13 12 Q 0 16 -13 12 Z" fill="#5A3A22" opacity={0.9} />
      <ellipse cx={0} cy={-36} rx={15} ry={4.6} fill="none" stroke={C.tinta} strokeWidth={7} /><ellipse cx={0} cy={-36} rx={15} ry={4.6} fill="none" stroke="#FFD43B" strokeWidth={4} />
    </g>
  );
};

const Salpica: React.FC<{ x: number; y: number; k: number; e?: number; n?: number }> = ({ x, y, k, e = 1, n = 12 }) => {
  if (k < 0 || k > 22) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`} opacity={interpolate(k, [14, 22], [1, 0], clamp)}>
      {Array.from({ length: n }).map((_, j) => {
        const a = -Math.PI * (0.1 + (j / (n - 1)) * 0.8), v = 13 + semilla(`sp${j}`) * 9;
        return <circle key={j} cx={Math.cos(a) * (90 + v * k)} cy={Math.sin(a) * v * k + 0.95 * k * k + 14} r={Math.min(3 + k * 3, 13 - k * 0.35)} fill="#EAF8FF" stroke={C.tinta} strokeWidth={3.4} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- Escena
export const Barcos: React.FC = () => {
  const { def, t } = useEscena();
  const f = useCurrentFrame();
  const total = t.duracion;
  const m = useMemo(() => {
    const r: Record<string, number> = {};
    for (const [k, v] of Object.entries(def.momentos as Record<string, Momento>)) r[k] = resolver(t, v);
    return r;
  }, [def, t]);
  const vuelta = m.vuelta;
  const otra = f >= vuelta;
  const fl = otra ? f - total : f;

  // Cuándo deja de contar cada barco, y cuándo aparece su barril.
  const cae: Record<number, number> = { 5: m.choque, 2: m.gira + 12, 3: m.queman + 16, 1: m.capturado + 3, 4: Infinity };
  const barril: Record<number, number> = { 5: m.choque + 40, 2: m.gira + 30, 3: m.queman + 44, 1: m.vuelve - 8, 4: Infinity };
  const quedan = otra ? 5 : NAVES.filter((b) => cae[b.n] > f).length;
  const ano = otra || f < m.el5 ? 1519 : f < m.filipinas ? 1520 : f < m.el1 ? 1521 : 1522;

  // ---- Color del día
  const eje = [0, m.salen + 40, m.el5 - 8, m.choque + 10, m.el2, m.pacifico, m.ratas, m.filipinas + 6, m.el3 + 6, m.quedan2, m.el1 + 20, m.capturado + 14, m.vuelve + 14, m.el4, vuelta];
  const pal = (l: string[]) => (otra ? l[0] : interpolateColors(f, eje, l));
  const cieloA = pal(["#FF9E7A", "#5FBDF0", "#4F6E8E", "#3B5470", "#86B4CF", "#3FA9EE", "#F59B45", "#5CC3EE", "#58BDEB", "#F7B24D", "#C9566A", "#4A3578", "#10173A", "#24306A", "#FF9E7A"]);
  const cieloB = pal(["#FFE7B8", "#D6F2FF", "#9DB2C4", "#8097AC", "#DCEBF2", "#D3F1FF", "#FFE0A0", "#D9F5FF", "#D9F5FF", "#FFE1A0", "#F9A77A", "#C96F88", "#3D4C8C", "#F0957A", "#FFE7B8"]);
  const marA = pal(["#5CC4D6", "#3FB3D9", "#4E7F9C", "#41708C", "#5C9DB5", "#3FB9E3", "#4FA9B8", "#45C9CF", "#43C5CB", "#57A9B4", "#6B6F9C", "#3E4277", "#1D2A5C", "#3B4C8A", "#5CC4D6"]);
  const marB = pal(["#1E7FA8", "#1670AB", "#23465E", "#1D3B52", "#2B6480", "#0F6FB5", "#1F6B8E", "#17839A", "#167F96", "#246C86", "#33386E", "#1B1E4C", "#0B1233", "#1B2559", "#1E7FA8"]);
  const noche = otra ? interpolate(f, [vuelta, vuelta + 6], [1, 0], clamp) * 0.4 : interpolate(f, [m.capturado, m.vuelve + 6, m.el4, vuelta], [0, 1, 0.75, 0.3], clamp);
  const tormenta = otra ? 0 : interpolate(f, [m.el5 - 10, m.el5 + 4, m.choque + 26, m.el2 + 2], [0, 1, 1, 0], clamp);

  // ---- Paisajes que pasan
  const pasa = (a: number, b: number) => interpolate(f, [a - 26, a, b, b + 26], [1500, 60, -60, -1500], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const sevillaX = otra ? 0 : f < m.el5 ? interpolate(f, [m.salen, m.salen + 70], [0, -1500], { ...clamp, easing: Easing.in(Easing.quad) }) : interpolate(f, [m.vuelve - 4, m.el4 + 8], [1700, 0], { ...clamp, easing: Easing.out(Easing.quad) });

  // ---- Cámara
  const nave = (n: number) => NAVES[n - 1];
  // La Victoria deja su carril y llega al centro, con Sevilla detrás; al cerrar el bucle vuelve a su sitio.
  const llega = otra ? 1 - interpolate(f, [vuelta, vuelta + 13], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }) : interpolate(f, [m.vuelve + 4, m.el4 + 6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const naves = NAVES.map((b) => (b.n === 4 ? { ...b, x: b.x + (560 - b.x) * llega, y: b.y + (850 - b.y) * llega } : b));
  const enfoca = (n: number, z: number, dx = 0, dy = 0) => ({ x: nave(n).x + dx, y: nave(n).y - 120 + dy, z });
  const LEJOS = { x: 540, y: 960, z: 1 };
  const cam = claves([
    { f: 0, ...LEJOS }, { f: m.el5 - 6, ...LEJOS }, { f: m.el5 + 7, ...enfoca(5, 1.9, 70, -60) }, { f: m.choque + 24, ...enfoca(5, 2, 70, -60) }, { f: m.choque + 36, ...LEJOS },
    { f: m.el2 - 4, ...LEJOS }, { f: m.el2 + 7, ...enfoca(2, 1.8, -40, -20) }, { f: m.gira + 6, ...enfoca(2, 1.8, -60, -20) }, { f: m.gira + 20, ...LEJOS },
    { f: m.galleta - 14, ...LEJOS }, { f: m.galleta - 2, ...enfoca(3, 2.75, 0, 10) }, { f: m.ratas + 22, ...enfoca(3, 2.95, 0, 6) }, { f: m.filipinas - 4, ...LEJOS },
    { f: m.filipinas + 4, ...LEJOS }, { f: m.muerte - 3, ...enfoca(1, 2.5, -70, -30) }, { f: m.muerte + 30, ...enfoca(1, 2.6, -70, -60) }, { f: m.muerte + 42, ...LEJOS },
    { f: m.el3 - 2, ...LEJOS }, { f: m.el3 + 9, ...enfoca(3, 1.9, 60, -20) }, { f: m.queman + 26, ...enfoca(3, 1.95, 60, -20) }, { f: m.queman + 40, ...LEJOS },
    { f: m.el1 - 3, ...LEJOS }, { f: m.el1 + 9, ...enfoca(1, 1.9, 50, -10) }, { f: m.capturado + 24, ...enfoca(1, 2, 50, -10) }, { f: m.capturado + 38, ...LEJOS },
    { f: m.vuelve - 4, ...LEJOS }, { f: m.el4 + 8, x: 556, y: 687, z: 1.5 }, { f: vuelta, x: 556, y: 692, z: 1.56 }, { f: Math.min(vuelta + 13, total - 5), ...LEJOS }, { f: total, ...LEJOS },
  ] as Clave[], f);
  let tiembla = tormenta * 3;
  for (const [g, a] of [[m.choque, 26], [m.capturado + 3, 24], [m.muerte, 9], [m.queman, 6]] as const) {
    const k = f - g;
    if (k >= 0 && k < 14) tiembla += a * (1 - k / 14);
  }
  const tx = Math.sin(f * 2.7) * tiembla, ty = Math.cos(f * 2.1) * tiembla;

  const ola = (x: number, y: number) => Math.sin(x * 0.016 + fl * 0.12 + y) * (7 + tormenta * 9) + Math.sin(x * 0.037 - fl * 0.07 + y * 2) * 3;
  const banda = (y: number, alto: number) => {
    let d = "";
    for (let x = -300; x <= 1400; x += 34) d += `${d ? "L" : "M"} ${x} ${(y + ola(x, y)).toFixed(1)} `;
    return d + `L 1400 ${y + alto} L -300 ${y + alto} Z`;
  };

  // ---- Cada barco
  const pinta = (b: Nave) => {
    const { n } = b;
    const mec = Math.sin(fl * 0.105 + n * 1.4) * (7 + tormenta * 8), gir = Math.sin(fl * 0.085 + n * 1.1) * (2.2 + tormenta * 3.4);
    let dx = Math.sin(fl * 0.04 + n * 2) * 9, dy = mec, giro = gir, sx = 1, quemado = 0;
    let visible = true;
    // Vuelven a salir del agua para cerrar el bucle.
    if (otra) {
      const ini = vuelta + 3 + (n - 1) * 2;
      const p = n === 4 ? 1 : interpolate(f, [ini, Math.min(ini + 12, total - 3)], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
      dy += (1 - p) * 360;
    } else {
      if (n === 5) {
        dx += interpolate(f, [m.el5, m.choque], [0, 62], { ...clamp, easing: Easing.in(Easing.cubic) });
        if (f >= m.choque) visible = false;
      }
      if (n === 2) {
        const g = f - m.gira;
        sx = interpolate(g, [-2, 7], [1, -1], { ...clamp, easing: Easing.inOut(Easing.quad) });
        dx += interpolate(g, [6, 34], [0, -1300], { ...clamp, easing: Easing.in(Easing.quad) });
        if (g > 8) giro += 5;
        if (g > 36) visible = false;
      }
      if (n === 3) {
        quemado = interpolate(f, [m.queman, m.queman + 20], [0, 0.9], clamp);
        dy += interpolate(f, [m.queman + 14, m.queman + 46], [0, 380], { ...clamp, easing: Easing.in(Easing.quad) });
        giro += interpolate(f, [m.queman + 14, m.queman + 46], [0, -9], clamp);
        if (f > m.queman + 47) visible = false;
      }
      if (n === 1) {
        dy += interpolate(f, [m.agua, m.capturado], [0, 44], clamp) + interpolate(f, [m.vuelve - 14, m.vuelve + 8], [0, 380], { ...clamp, easing: Easing.in(Easing.quad) });
        giro += interpolate(f, [m.agua, m.capturado], [0, 6], clamp);
        if (f > m.vuelve + 9) visible = false;
      }
    }
    if (!visible) return null;

    // Caras y tripulación
    const hook = f < m.salen || otra;
    const hambre = !otra && f >= m.pacifico + 6 && f < m.filipinas;
    const pocos = !otra && f >= m.filipinas - 4;
    const mira = (x: number, y: number) => {
      const ox = b.x + dx + x, oy = b.y + y;
      let q: { x: number; y: number } | null = null;
      if (!otra && f >= m.el5 && f < m.el2 - 4 && n !== 5) q = { x: nave(5).x + 90, y: nave(5).y - 90 };
      if (!otra && f >= m.el2 && f < m.pacifico && n !== 2) q = { x: nave(2).x + interpolate(f - m.gira, [6, 34], [0, -1300], clamp), y: nave(2).y - 100 };
      if (!otra && f >= m.muerte && f < m.el3 && n !== 1) q = { x: nave(1).x - 120, y: nave(1).y - 240 };
      if (!otra && f >= m.queman && f < m.quedan2 && n !== 3) q = { x: nave(3).x, y: nave(3).y - 140 };
      if (!otra && f >= m.agua && f < m.vuelve && n !== 1) q = { x: nave(1).x, y: nave(1).y - 140 };
      if (!q) return { mx: Math.sin(fl * 0.05 + n + x) * 2, my: 0, atento: false };
      const d = Math.hypot(q.x - ox, q.y - oy) || 1;
      return { mx: ((q.x - ox) / d) * 5, my: ((q.y - oy) / d) * 4, atento: true };
    };
    const puesto: [number, number][] = [[-138, -160], [-44, -112], [44, -110]];
    const gente = puesto.map(([x, y], k) => {
      const g = mira(x, y);
      let cara: Cara = hook ? (k === 1 ? "feliz" : "contento") : g.atento ? "miedo" : "feliz";
      let brazos: [number, number] = hook && k !== 1 ? [k ? 24 : 150 + Math.sin(fl * 0.8377 + n) * 18, 150 + Math.sin(fl * 0.8377 + n + k) * 18] : g.atento ? [120, 120] : [24, 24];
      let extra: React.ReactNode = null, palido = 0, mx = g.mx, my = g.my, yy = y + Math.abs(Math.sin(fl * (Math.PI / 15) + k + n)) * (hook ? -7 : -2.5);
      const capitan = k === 0;
      if (hambre) { cara = k === 1 ? "ko" : "triste"; brazos = [16, 16]; palido = interpolate(f, [m.pacifico + 6, m.galleta], [0, 1], clamp); mx = 0; my = 2; }
      if (pocos) {
        if (n === 3 && k !== 1) return null;
        if (n === 4 && k === 2 && f < m.queman + 24) return null;
        if (n === 1 && k === 0 && f >= m.muerte) return null;
      }
      if (n === 3 && hambre && f >= m.galleta - 14) {
        const cuando = [m.galleta, m.cuero, m.ratas][k];
        const s = spring({ frame: f - cuando + 2, fps: FPS, config: { stiffness: 320, damping: 13 } });
        if (f >= cuando - 2) {
          cara = k === 2 ? "susto" : k === 0 ? "dolor" : "ko"; brazos = [150, 150];
          extra = <g transform={`translate(${[-6, -26, 50][k]} ${-74 - (capitan ? 6 : 0)}) scale(${s * 1.08})`}>{k === 0 ? <Galleta f={f} /> : k === 1 ? <Bota /> : <Rata f={f} />}</g>;
        }
      }
      if (n === 5 && !otra && f >= m.el5) { cara = f > m.choque - 9 ? "susto" : "miedo"; brazos = [150, 150]; mx = 5; my = 1; }
      if (n === 2 && !otra && f >= m.el2) {
        cara = f < m.gira - 2 ? "arriba" : "contento"; mx = f < m.gira - 2 ? Math.sin(f * 0.5) * 6 : 0; my = 0;
        brazos = f < m.gira ? [20, 20] : [24, 152 + Math.sin(f * 0.9) * 20];
      }
      if (n === 1 && capitan && !otra && f >= m.filipinas && f < m.muerte) { cara = f > m.muerte - 7 ? "susto" : "feliz"; brazos = [24, 150]; mx = 4; my = -2; }
      if (n === 1 && !otra && f >= m.muerte && f < m.quedan2) { cara = "llanto"; brazos = [30, 30]; mx = 0; my = 0; }
      if (n === 3 && !otra && f >= m.el3 && f < m.queman) { cara = "triste"; mx = Math.sin((f - m.el3) * 0.35) * 6; my = 0; brazos = [70, 70]; }
      if (n === 3 && !otra && f >= m.queman) return null;
      if (n === 1 && !otra && f >= m.agua) { cara = f >= m.capturado ? "triste" : "susto"; brazos = f >= m.capturado ? [130, 130] : [90 + Math.sin(f * 0.9 + k * 3) * 60, 90 - Math.sin(f * 0.9 + k * 3) * 60]; mx = 0; my = 0; }
      if (n === 4 && !otra && f >= m.vuelve) { cara = f >= m.el4 ? "contento" : "feliz"; mx = f >= m.el4 ? 0 : 3; my = 0; brazos = f >= m.el4 ? [150 + Math.sin(f * 0.7 + k) * 18, 150 - Math.sin(f * 0.7 + k) * 18] : [24, 24]; yy = y - (f >= m.el4 ? Math.abs(Math.sin(f * (Math.PI / 12) + k)) * 14 : 0); }
      return <Marinero key={k} x={x} y={yy} id={n * 3 + k} gorro={b.gorros[k]} f={fl} cara={cara} mx={mx * sx} my={my} brazos={brazos} ropa={k === 1 ? "#F7E8C4" : b.color} barba={capitan ? (n === 1 ? "#3B2A20" : n === 4 ? "#C8692E" : undefined) : undefined} palido={palido}>{extra}</Marinero>;
    });

    const viejo = n === 4 && !otra ? interpolate(f, [m.quedan2, m.vuelve], [0, 1], clamp) : 0;
    return (
      <g key={n} clipPath={`url(#agua${n})`}>
        <g transform={`translate(${b.x + dx} ${b.y + dy}) rotate(${giro}) scale(${b.e * sx} ${b.e})`}>
          {n === 2 && sx < 0
            ? <g><Casco nave={b} f={fl} gente={gente} /></g>
            : <Casco nave={b} f={fl} gente={gente} quemado={quemado} viejo={viejo} />}
          {/* el número y el nombre se leen siempre al derecho, también con el barco girado */}
          {n === 2 && sx < 0 && (
            <g transform="scale(-1 1)">
              <path d="M -78 -262 L 78 -262 L 74 -142 L -74 -142 Z" fill={b.color} /><text x={0} y={-160} textAnchor="middle" fontFamily={FUENTE_TITULO} fontSize={146} fill="#fff" stroke={C.tinta} strokeWidth={20} paintOrder="stroke">2</text>
              <path d="M -112 -34 L 112 -34 L 112 2 L -112 2 Z" fill={MADERA} /><text x={2} y={-8} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={900} fontSize={29} letterSpacing={1} fill="#FFF3D6" stroke="#3A2415" strokeWidth={5} paintOrder="stroke">SAN ANTONIO</text>
            </g>
          )}
          {n === 3 && quemado > 0 && [[-140, -118, 0.9], [-70, -70, 1.15], [0, -120, 1.3], [70, -70, 1.1], [140, -92, 0.9], [20, -250, 0.9]].map(([x, y, e], k) => <Llama key={k} x={x} y={y} e={e * interpolate(f, [m.queman + k, m.queman + 9 + k], [0, 1], clamp)} f={f} k={k} />)}
          {/* vías de agua */}
          {n === 1 && !otra && f >= m.agua - 4 && f < m.vuelve - 6 && [[-96, -20, -1], [-20, -6, -1], [70, -14, 1], [128, -30, 1]].map(([x, y, s], k) => {
            const l = interpolate(f, [m.agua - 4 + k * 3, m.agua + 4 + k * 3], [0, 1], clamp) * (0.9 + 0.12 * Math.sin(f + k));
            return <g key={k} fill="none" strokeLinecap="round"><path d={`M ${x} ${y} q ${s * 40 * l} ${-74 * l} ${s * 84 * l} ${30 * l}`} stroke={C.tinta} strokeWidth={24} /><path d={`M ${x} ${y} q ${s * 40 * l} ${-74 * l} ${s * 84 * l} ${30 * l}`} stroke="#8FDBF7" strokeWidth={14} /></g>;
          })}
          {/* flechas clavadas tras el combate */}
          {n === 1 && !otra && f >= m.muerte - 3 && [[-60, -252, -24], [42, -282, -14], [62, -196, -32], [-150, -84, -20], [118, -196, -26]].map(([x, y, a], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${a})`} {...T}><path d="M 0 0 L 52 0" strokeWidth={8} /><path d="M 2 0 L 52 0" stroke="#E9C48A" strokeWidth={3.6} /><path d="M 44 0 l 14 -9 M 44 0 l 14 9 M 52 0 l 12 -8 M 52 0 l 12 8" stroke="#E5484D" strokeWidth={4} /></g>)}
        </g>
        {/* jaula */}
        {n === 1 && !otra && f >= m.capturado - 6 && (() => {
          const p = interpolate(f, [m.capturado - 6, m.capturado + 3], [-900, 0], { ...clamp, easing: Easing.in(Easing.quad) }) + (f > m.capturado + 3 ? -Math.abs(Math.sin((f - m.capturado - 3) * 0.6)) * 18 * Math.exp(-(f - m.capturado - 3) / 5) : 0) + interpolate(f, [m.vuelve - 14, m.vuelve + 8], [0, 380], { ...clamp, easing: Easing.in(Easing.quad) });
          return (
            <g transform={`translate(${b.x + 14} ${b.y + p})`} {...T} fill="none">
              {[C.tinta, "#B9C4CC"].map((c, j) => <g key={c} stroke={c} strokeWidth={j ? 9 : 21}><path d="M -212 20 L -212 -350 L 212 -350 L 212 20 M -212 -180 L 212 -180" />{[-142, -71, 0, 71, 142].map((x) => <path key={x} d={`M ${x} -350 L ${x} 20`} />)}<path d="M 0 -350 L 0 -392" /></g>)}
              <rect x={-30} y={-206} width={60} height={56} rx={9} fill="#F2B01E" strokeWidth={7} /><path d="M -17 -206 q 0 -30 17 -30 q 17 0 17 30" strokeWidth={8} /><circle cx={0} cy={-182} r={7} fill={C.tinta} /><path d="M 0 -180 L 0 -166" strokeWidth={7} />
            </g>
          );
        })()}
      </g>
    );
  };

  // Santiago partido en dos, y sus marineros con flotador
  const roto = (() => {
    const k = f - m.choque;
    if (k < 0 || k > 60 || otra) return null;
    const b = nave(5), h = interpolate(k, [0, 44], [0, 330], { ...clamp, easing: Easing.in(Easing.quad) });
    return (
      <g clipPath="url(#agua5)">
        {([-1, 1] as const).map((s) => (
          <g key={s} transform={`translate(${b.x + 62 + s * k * 0.9} ${b.y + h}) rotate(${s * Math.min(34, 6 + k * 1.1)}) scale(${b.e})`}>
            <g clipPath={s < 0 ? "url(#izq)" : "url(#der)"}><Casco nave={b} f={f} gente={null} /></g>
          </g>
        ))}
      </g>
    );
  })();
  const nadan = !otra && f >= m.choque && f < m.choque + 78 && [0, 1, 2].map((k) => {
    const q = f - m.choque, b = nave(5);
    const dest = k === 1 ? { x: nave(4).x - 110, y: nave(4).y + 30 } : { x: nave(3).x + (k ? 60 : -70), y: nave(3).y + 40 };
    const p = interpolate(q, [22, 72], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
    const salto = Math.sin(Math.min(1, q / 18) * Math.PI) * 190;
    const x0 = b.x + 40 + (k - 1) * 110 * Math.min(1, q / 18);
    const x = x0 + (dest.x - x0) * p, y = b.y - 10 - salto + (dest.y - b.y + 10) * p + Math.sin(f * 0.3 + k) * 5;
    return (
      <g key={k} transform={`translate(${x} ${y}) rotate(${q < 18 ? q * 20 : Math.sin(f * 0.3 + k) * 8}) scale(0.9)`} opacity={interpolate(q, [70, 78], [1, 0], clamp)}>
        <Marinero x={0} y={-36} id={15 + k} gorro={b.gorros[k]} f={f} cara={q < 24 ? "susto" : "triste"} brazos={[128 + Math.sin(f * 0.8) * 24, 128 - Math.sin(f * 0.8) * 24]} ropa={b.color} />
        <g {...T}><ellipse cx={0} cy={14} rx={44} ry={17} fill="#fff" strokeWidth={5} /><path d="M -40 8 L -22 18 L -22 28 L -42 20 Z M 40 8 L 22 18 L 22 28 L 42 20 Z" fill={C.rojo} strokeWidth={0} /><ellipse cx={0} cy={9} rx={24} ry={7} fill={b.color} strokeWidth={4} /></g>
      </g>
    );
  });

  const roca = (() => {
    if (otra || f < m.el5 - 2 || f > m.el2 + 4) return null;
    const s = interpolate(f, [m.el5 - 2, m.el5 + 10, m.choque + 36, m.el2 + 2], [0, 1, 1, 0], { ...clamp, easing: Easing.out(Easing.quad) });
    return (
      <g clipPath="url(#agua5)"><g transform={`translate(${nave(5).x + 268} ${nave(5).y + 20 + (1 - s) * 260})`} {...T}>
        <path d="M -108 30 L -92 -60 L -50 -92 L -34 -178 L 20 -214 L 62 -128 L 104 -96 L 124 30 Z" fill="#6E7684" strokeWidth={8} /><path d="M -34 -178 L 20 -214 L 40 -172 L 6 -150 L -20 -160 Z" fill="#fff" strokeWidth={6} /><path d="M -50 -92 L -20 -60 L -40 0 M 62 -128 L 50 -70 L 74 -10" fill="none" stroke="#4B5260" strokeWidth={6} />
        <Pinguino x={14} y={-206} f={f} k={1} />
      </g></g>
    );
  })();

  // ---- Rótulos
  const cuentaIdx = f >= m.uno ? 2 : f >= m.dos ? 1 : f >= m.tres ? 0 : -1;
  const kCuenta = cuentaIdx >= 0 ? f - [m.tres, m.dos, m.uno][cuentaIdx] : 0;
  const saleTitulo = otra ? interpolate(f, [Math.min(vuelta + 5, total - 9), total - 2], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) }) : 1 - interpolate(f, [m.salen - 5, m.salen + 4], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const entra = otra ? interpolate(f, [vuelta, vuelta + 7], [1, 0], clamp) : spring({ frame: f - m.salen - 1, fps: FPS, config: { stiffness: 190, damping: 17 } });
  const golpe = Math.max(0, ...Object.values(cae).map((x) => (f >= x && f < x + 9 ? 1 - (f - x) / 9 : 0)));
  const lugares: [number, string][] = [[m.salen, "SEVILLA"], [m.el5 - 12, "PATAGONIA"], [m.el2 - 6, "ESTRECHO DE MAGALLANES"], [m.pacifico, "OCÉANO PACÍFICO"], [m.filipinas - 6, "FILIPINAS"], [m.quedan2 + 6, "ISLAS MOLUCAS"], [m.vuelve, "RUMBO A CASA"], [m.el4 - 4, "SEVILLA"]];
  const li = lugares.reduce((a, [g], k) => (f >= g ? k : a), 0);
  const kl = f - lugares[li][0];
  const conCartel = [[m.choque, 34], [m.gira, 26], [m.muerte, 36], [m.queman, 34], [m.capturado, 34]].some(([g, d]) => f >= g && f < g + d);
  const enPrimerPlano = cam.z > 1.35 || conCartel;

  return (
    <AbsoluteFill style={{ background: "#1E7FA8" }}>
      <svg width={ANCHO} height={ALTO} viewBox={`0 0 ${ANCHO} ${ALTO}`} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="cieloB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cieloA} /><stop offset="1" stopColor={cieloB} /></linearGradient>
          <linearGradient id="mar" gradientUnits="userSpaceOnUse" x1="0" y1={HORIZONTE} x2="0" y2={1920}><stop offset="0" stopColor={marA} /><stop offset="1" stopColor={marB} /></linearGradient>
          <clipPath id="izq"><path d="M -400 -500 L 10 -500 L -14 -300 L 16 -200 L -12 -100 L 14 -40 L -6 100 L -400 100 Z" /></clipPath>
          <clipPath id="der"><path d="M 400 -500 L 10 -500 L -14 -300 L 16 -200 L -12 -100 L 14 -40 L -6 100 L 400 100 Z" /></clipPath>
          {naves.map((b) => <clipPath key={b.n} id={`agua${b.n}`}><rect x={-1200} y={-900} width={3400} height={900 + b.y + 26} /></clipPath>)}
        </defs>
        <g transform={`translate(${ANCHO / 2 + tx} ${ALTO / 2 + ty}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
          <rect x={-500} y={-700} width={2080} height={HORIZONTE + 760} fill="url(#cieloB)" />
          {noche > 0.05 && Array.from({ length: 60 }).map((_, k) => <circle key={k} cx={semilla(`bx${k}`) * 1300 - 110} cy={semilla(`by${k}`) * 400 - 60} r={1.6 + semilla(`br${k}`) * 2.6} fill="#fff" opacity={noche * (0.4 + 0.5 * Math.abs(Math.sin(fl * 0.06 + k)))} />)}
          {/* sol o luna */}
          {tormenta < 0.9 && noche < 0.6 && <g opacity={(1 - tormenta) * (1 - noche)} transform={`translate(${otra || f < m.el5 ? 150 : 880} ${otra || f < m.el5 ? 350 : interpolate(f, [m.el2, m.quedan2, m.capturado], [130, 250, 430], clamp)})`}><circle r={104} fill="#FFF3B0" opacity={0.35} /><circle r={66} fill={f > m.quedan2 && !otra ? "#FF7A45" : "#FFD24D"} /></g>}
          {noche > 0.3 && !otra && <g opacity={noche} transform="translate(200 150)"><circle r={74} fill="#FDF6D8" opacity={0.16} /><circle r={48} fill="#FDF6D8" /><circle cx={-14} cy={-10} r={9} fill="#E8DDB5" /><circle cx={14} cy={13} r={11} fill="#E8DDB5" /></g>}
          {[0, 1, 2].map((k) => {
            const x = ((k * 520 - fl * 1.6) % 1700 + 1700) % 1700 - 300;
            return <g key={k} transform={`translate(${x} ${84 + k * 70}) scale(${1 - k * 0.16})`} fill={interpolateColors(tormenta, [0, 1], ["#ffffff", "#5E6E80"])} opacity={0.8 * (1 - noche)}><ellipse rx={92} ry={24} /><circle cx={-28} cy={-18} r={30} /><circle cx={24} cy={-24} r={38} /></g>;
          })}
          {/* paisajes */}
          {sevillaX > -1450 && sevillaX < 1650 && <g transform={`translate(${540 + sevillaX} ${HORIZONTE})`}><Sevilla noche={noche} /></g>}
          {!otra && (
            <>
              <g transform={`translate(${540 + pasa(m.el5 - 4, m.pacifico - 26)} ${HORIZONTE})`}>{f > m.el5 - 34 && f < m.pacifico + 4 && <Patagonia f={f} />}</g>
              <g transform={`translate(${540 + pasa(m.filipinas, m.quedan2 - 8)} ${HORIZONTE})`}>{f > m.filipinas - 30 && f < m.quedan2 + 24 && <Isla f={f} />}</g>
              <g transform={`translate(${540 + pasa(m.quedan2 + 22, m.capturado + 24)} ${HORIZONTE})`}>{f > m.quedan2 - 8 && f < m.capturado + 52 && <Isla f={f} volcan />}</g>
            </>
          )}
          {/* mar */}
          <path d={banda(HORIZONTE, 1700)} fill="url(#mar)" />
          <path d={banda(HORIZONTE, 1700)} fill="none" stroke="#fff" strokeWidth={5} opacity={0.45} />
          {Array.from({ length: 46 }).map((_, k) => {
            const y = HORIZONTE + 46 + semilla(`oy${k}`) * 1420, v = 2.2 + (y - HORIZONTE) / 420;
            const x = (((semilla(`ox${k}`) * 1500 - fl * v * 1.7) % 1500) + 1500) % 1500 - 200;
            return <path key={k} d={`M ${x} ${y} q 17 -13 34 0 q 17 -13 34 0`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.3} />;
          })}
          {/* barcos, del más lejano al más cercano, cada uno con su ola por delante */}
          {naves.map((b) => (
            <g key={b.n}>
              {!otra && f >= barril[b.n] && llega < 1 && <g transform={`translate(0 ${llega * 60})`} opacity={1 - llega}><Barril nave={b} f={f} k={f - barril[b.n]} /></g>}
              {b.n === 5 && roca}
              {pinta(b)}
              {b.n === 5 && roto}
              {(otra || f < barril[b.n] || b.n === 4) && (
                <>
                  <path d={banda(b.y + 8, 56)} fill="url(#mar)" />
                  <path d={`M ${b.x - 210} ${b.y + 10 + ola(b.x - 210, b.y + 8)} ${Array.from({ length: 12 }).map((_, j) => { const x = b.x - 210 + (j + 1) * 36; return `L ${x} ${b.y + 8 + ola(x, b.y + 8)}`; }).join(" ")}`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.75} />
                </>
              )}
            </g>
          ))}
          {nadan}
          <Salpica x={nave(5).x + 130} y={nave(5).y - 30} k={f - m.choque} e={1.3} n={16} />
          {f >= m.choque && f < m.choque + 7 && <g transform={`translate(${nave(5).x + 170} ${nave(5).y - 90}) scale(${1 + (f - m.choque) * 0.12})`} {...T}><path d="M 0 -110 L 26 -44 L 92 -72 L 54 -12 L 114 24 L 44 30 L 48 100 L 2 48 L -46 98 L -40 30 L -112 22 L -52 -14 L -90 -74 L -24 -44 Z" fill="#FFD43B" strokeWidth={9} /></g>}
          <Salpica x={nave(3).x} y={nave(3).y} k={f - m.queman - 34} e={1.2} />
          <Salpica x={nave(1).x} y={nave(1).y} k={f - m.capturado - 3} e={1.4} n={16} />
          {otra && NAVES.filter((b) => b.n !== 4).map((b) => <Salpica key={b.n} x={b.x} y={b.y} k={f - vuelta - 3 - (b.n - 1) * 2} e={0.9} n={9} />)}
          {/* marinero que salta del 3 al 4 */}
          {!otra && f >= m.queman && f < m.queman + 24 && (() => {
            const p = (f - m.queman) / 24, a = nave(3), b = nave(4);
            return <g transform={`translate(${a.x - 40 + (b.x + 84 - a.x) * p} ${a.y - 106 + (b.y - a.y) * p - Math.sin(p * Math.PI) * 190}) rotate(${p * 360})`}><Marinero x={0} y={0} id={10} gorro={4} f={f} cara="susto" brazos={[150, 150]} ropa="#F7E8C4" /></g>;
          })()}
          {/* flechas que vuelan hacia Magallanes */}
          {!otra && f >= m.muerte - 12 && f < m.muerte && [0, 1, 2, 3, 4].map((k) => {
            const p = interpolate(f, [m.muerte - 12 + k, m.muerte - 3 + k], [0, 1], clamp), a = nave(1);
            return p < 1 && <g key={k} transform={`translate(${a.x - 130 + k * 40 + (1 - p) * 640} ${a.y - 170 - k * 26 - (1 - p) * 260}) rotate(-22)`} {...T}><path d="M 0 0 L 58 0" strokeWidth={8} /><path d="M 2 0 L 58 0" stroke="#E9C48A" strokeWidth={3.6} /><path d="M 50 0 l 14 -9 M 50 0 l 14 9" stroke="#E5484D" strokeWidth={4} /><path d="M 0 0 l 12 -8 M 0 0 l 12 8" strokeWidth={5} /></g>;
          })}
          {!otra && <Fantasmita x={nave(1).x - 138} y={nave(1).y - 190} k={f - m.muerte - 2} />}
          {!otra && f >= m.muerte && f < m.muerte + 13 && Array.from({ length: 7 }).map((_, j) => { const p = (f - m.muerte) / 13, a = j * 0.9; return <circle key={j} cx={nave(1).x - 138 + Math.cos(a) * 56 * Math.sqrt(p)} cy={nave(1).y - 150 + Math.sin(a) * 46 * Math.sqrt(p)} r={22 * (1 - p * 0.75)} fill="#fff" stroke={C.tinta} strokeWidth={3} opacity={1 - p * p} />; })}
          {/* humo del 3 */}
          {!otra && f >= m.queman && f < m.queman + 70 && Array.from({ length: 9 }).map((_, j) => { const p = (((f - m.queman) * 1.1 + j * 10) % 90) / 90; return f - m.queman > j * 3 && <circle key={j} cx={nave(3).x + 20 + p * 90 + Math.sin(j) * 40} cy={nave(3).y - 230 - p * 260} r={20 + p * 44} fill="#4A4048" opacity={0.6 * (1 - p) * interpolate(f, [m.queman + 44, m.queman + 70], [1, 0], clamp)} />; })}
          {/* confeti del 4 */}
          {!otra && f > m.el4 + 6 && Array.from({ length: 30 }).map((_, k) => {
            const q = f - m.el4 - 6 - semilla(`kr${k}`) * 6;
            if (q < 0) return null;
            const a = -Math.PI * (0.12 + semilla(`ka${k}`) * 0.76), v = 11 + semilla(`kv${k}`) * 10;
            return <rect key={k} x={-7} y={-4.5} width={14} height={9} fill={NAVES[k % 5].color} transform={`translate(${naves[3].x + Math.cos(a) * v * q * 0.62} ${naves[3].y - 170 + Math.sin(a) * v * q + 0.34 * q * q}) rotate(${q * 17 + k * 40})`} />;
          })}
          {noche > 0.02 && <rect x={-500} y={HORIZONTE} width={2080} height={1700} fill="#0C1440" opacity={0.16 * noche} />}
        </g>
        {/* tormenta, por delante de todo */}
        {tormenta > 0.02 && (
          <g opacity={tormenta}>
            <rect width={ANCHO} height={ALTO} fill="#14202E" opacity={0.26} />
            {Array.from({ length: 110 }).map((_, k) => { const y = ((semilla(`ry${k}`) * 2200 + f * 74) % 2200) - 150, x = ((semilla(`rx${k}`) * 1400 - f * 20) % 1400 + 1400) % 1400 - 100; return <path key={k} d={`M ${x} ${y} l -18 74`} stroke="#DCEFFA" strokeWidth={4.4} strokeLinecap="round" opacity={0.55} />; })}
          </g>
        )}
      </svg>

      {/* sombra suave para leer el subtítulo cuando la cámara se acerca y hay otro barco debajo */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1372, height: 290, opacity: interpolate(cam.z, [1.1, 1.8], [0, 1], clamp), background: "linear-gradient(rgba(10,28,48,0), rgba(10,28,48,0.62) 32%, rgba(10,28,48,0.62) 68%, rgba(10,28,48,0))" }} />

      {/* rótulos fijos */}
      <Ficha x={278} titulo="AÑO" valor={String(ano)} color={C.azul} latido={0} entra={entra} />
      <Ficha x={802} titulo="BARCOS" valor={String(quedan)} color={C.rojo} latido={golpe * 1.6} entra={entra} />
      {f >= m.salen && !otra && (
        <div style={{ position: "absolute", left: 540, top: 314, transform: `translate(-50%, 0) scale(${0.7 + 0.3 * spring({ frame: kl, fps: FPS, config: { stiffness: 300, damping: 15 } })})`, opacity: entra * (enPrimerPlano ? 0 : 1), fontFamily: FUENTE_TEXTO, fontWeight: 900, fontSize: 36, color: C.papelClaro, background: C.tinta, borderRadius: 34, padding: "8px 30px", whiteSpace: "nowrap" }}>📍 {lugares[li][1]}</div>
      )}
      {(f < m.salen + 5 || otra) && <Titulo lineas={["ELIGE UN", "BARCO"]} y={(1 - saleTitulo) * -460} s={1 + 0.02 * Math.sin((fl * Math.PI) / 7.5)} cuenta={f < m.salen && cuentaIdx >= 0 ? ["3", "2", "1"][cuentaIdx] : null} pulso={1 + 0.5 * Math.exp(-kCuenta / 3)} />}
      <Cartel f={f} desde={m.choque + 3} hasta={m.choque + 30} titulo="¡CRAC!" pie="La Santiago · río Santa Cruz, 1520" />
      <Cartel f={f} desde={m.gira + 1} hasta={m.gira + 24} titulo="¡ADIÓS!" pie="La San Antonio deserta, 1520" />
      <Cartel f={f} desde={m.galleta} hasta={m.ratas - 1} titulo="GUSANOS" pie="Lo cuenta Pigafetta, que iba a bordo" />
      <Cartel f={f} desde={m.ratas} hasta={m.filipinas - 6} titulo="¡RATAS!" pie="Y se las vendían entre ellos" />
      <Cartel f={f} desde={m.muerte + 2} hasta={m.muerte + 34} titulo="MAGALLANES" pie="Mactán, 27 de abril de 1521" />
      <Cartel f={f} desde={m.queman + 2} hasta={m.queman + 32} titulo="¡FUEGO!" pie="La queman ellos mismos, 1521" />
      <Cartel f={f} desde={m.capturado + 5} hasta={m.capturado + 32} titulo="CAPTURADO" pie="por los portugueses, 1522" />
      <Cartel f={f} desde={m.el4 + 8} hasta={vuelta} titulo="LA VICTORIA" pie="18 hombres de unos 240" top={1334} />
      {f >= m.choque && f < m.choque + 5 && <AbsoluteFill style={{ background: "#fff", opacity: 0.7 - (f - m.choque) * 0.14 }} />}
      {[m.el5 + 12, m.el5 + 15].map((g) => f >= g && f < g + 2 && f < m.choque && <AbsoluteFill key={g} style={{ background: "#fff", opacity: 0.45 }} />)}
      {otra && f < vuelta + 6 && <AbsoluteFill style={{ background: "#FFF6D6", opacity: 0.75 - (f - vuelta) * 0.125 }} />}

      {/* sonido */}
      {(["tres", "dos", "uno"] as const).map((k) => <Sfx key={k} src="cien_tic" en={m[k]} vol={0.55} />)}
      <Sfx src="campana" en={m.salen - 2} vol={0.22} />
      <Sfx src="trueno" en={m.el5 + 2} vol={0.4} /><Sfx src="barco_crac" en={m.choque} vol={0.75} /><Sfx src="barco_agua" en={m.choque + 6} vol={0.4} />
      {[m.el5, m.el2, m.galleta - 10, m.muerte - 12, m.el3, m.el1].map((x, k) => <Sfx key={k} src="whoosh" en={x} vol={0.24} />)}
      <Sfx src="boing" en={m.gira} vol={0.4} /><Sfx src="zas" en={m.gira + 9} vol={0.35} />
      {[m.galleta, m.cuero, m.ratas].map((x, k) => <Sfx key={x} src={`cien_pop${2 - k}`} en={x - 1} vol={0.6} />)}
      <Sfx src="barco_rata" en={m.ratas + 5} vol={0.4} />
      <Sfx src="barco_flechas" en={m.muerte - 12} vol={0.5} /><Sfx src="cien_parca" en={m.muerte + 1} vol={0.35} />
      <Sfx src="barco_fuego" en={m.queman - 2} vol={0.55} /><Sfx src="barco_agua" en={m.queman + 34} vol={0.4} />
      <Sfx src="barco_chorro" en={m.agua - 4} vol={0.35} /><Sfx src="barco_jaula" en={m.capturado + 2} vol={0.7} />
      <Sfx src="cien_victoria" en={m.el4 + 6} vol={0.42} />
      <Sfx src="cien_renacer" en={vuelta} vol={0.45} /><Sfx src="barco_agua" en={vuelta + 4} vol={0.3} />
    </AbsoluteFill>
  );
};
