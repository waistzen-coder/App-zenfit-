import React from "react";
import { AbsoluteFill } from "remotion";
import { Nico } from "./motor/Nico";
import { C, FUENTE_TITULO } from "./motor/tema";

/**
 * Foto de perfil del canal: 800 × 800, la medida que pide YouTube. Se ve dentro de un círculo,
 * así que lo importante va en el centro: la cara de Nico con su casco de centurión y la corona de laurel.
 */
export const LADO_PERFIL = 800;

const Hoja: React.FC<{ x: number; y: number; giro: number; tam: number }> = ({ x, y, giro, tam }) => (
  <path transform={`translate(${x} ${y}) rotate(${giro})`} d={`M 0 0 Q ${tam * 0.45} ${-tam * 0.42} ${tam} 0 Q ${tam * 0.45} ${tam * 0.42} 0 0 Z`}
    fill={C.oro} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
);

/** Una rama de la corona: un arco de hojas doradas desde abajo hasta arriba de un lado (la otra es su espejo). */
const Rama: React.FC<{ lado: 1 | -1 }> = ({ lado }) => {
  const cx = LADO_PERFIL / 2, cy = 400, r = 318;
  const punto = (grados: number) => {
    const a = (grados * Math.PI) / 180;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
  };
  const desde = punto(100), hasta = punto(250);
  return (
    <g transform={lado === -1 ? `translate(${LADO_PERFIL} 0) scale(-1 1)` : undefined}>
      <path d={`M ${desde.x} ${desde.y} A ${r} ${r} 0 0 1 ${hasta.x} ${hasta.y}`} fill="none" stroke={C.tinta} strokeWidth={9} strokeLinecap="round" />
      {Array.from({ length: 8 }).map((_, k) => {
        const grados = 104 + k * 20;
        const { x, y } = punto(grados);
        const tam = 92 - k * 3;
        return (
          <g key={k}>
            <Hoja x={x} y={y} giro={grados + 90 + 145} tam={tam} />
            <Hoja x={x} y={y} giro={grados + 90 + 35} tam={tam} />
          </g>
        );
      })}
    </g>
  );
};

export const Perfil: React.FC<{ conTexto?: boolean }> = ({ conTexto = true }) => {
  const L = LADO_PERFIL;
  return (
    <AbsoluteFill>
      <svg width={L} height={L} viewBox={`0 0 ${L} ${L}`}>
        <defs>
          <radialGradient id="perfil-fondo" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stopColor="#3A4A86" />
            <stop offset="55%" stopColor="#232C55" />
            <stop offset="100%" stopColor="#10142B" />
          </radialGradient>
          <radialGradient id="perfil-luz" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE6B0" stopOpacity={0.75} />
            <stop offset="100%" stopColor="#FFE6B0" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={L} height={L} fill="url(#perfil-fondo)" />
        <g transform={`translate(${L / 2} ${L * 0.46})`} opacity={0.14}>
          {Array.from({ length: 16 }).map((_, k) => {
            const a1 = (k * 22.5 * Math.PI) / 180, a2 = ((k * 22.5 + 11.25) * Math.PI) / 180;
            return <path key={k} d={`M 0 0 L ${Math.cos(a1) * 900} ${Math.sin(a1) * 900} L ${Math.cos(a2) * 900} ${Math.sin(a2) * 900} Z`} fill="#FFC53D" />;
          })}
        </g>
        <circle cx={L / 2} cy={L * 0.44} r={250} fill="url(#perfil-luz)" />
        <Rama lado={1} />
        <Rama lado={-1} />
        <Nico x={L / 2} suelo={conTexto ? 1010 : 1060} escala={2.35} pose="quieto" expresion="muy_feliz" equipo={["tunica", "casco_centurion"]} f={6} id="perfil" />
      </svg>
      {conTexto && (
        <div style={{ position: "absolute", left: L / 2, top: 652, transform: "translateX(-50%) rotate(-3deg)", background: C.papelClaro, border: `8px solid ${C.tinta}`,
          borderRadius: 22, padding: "6px 28px 0", boxShadow: "0 10px 0 rgba(0,0,0,0.25)", whiteSpace: "nowrap" }}>
          <span style={{ fontFamily: FUENTE_TITULO, fontSize: 78, lineHeight: 1.05, color: C.rojo, WebkitTextStroke: `3px ${C.tinta}` }}>ASÍ VIVÍAN</span>
        </div>
      )}
    </AbsoluteFill>
  );
};
