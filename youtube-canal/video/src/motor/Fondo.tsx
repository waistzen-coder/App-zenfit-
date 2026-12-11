import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ALTO, ANCHO, C, SUELO, semilla } from "./tema";

export const esOscuro = (fondo?: string) => fondo === "noche";

const Estaca: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <path d={`M ${x - 9} ${y} L ${x - 9} ${y - h} L ${x} ${y - h - 16} L ${x + 9} ${y - h} L ${x + 9} ${y} Z`} />
);

const Suelo: React.FC<{ color?: string; linea?: string }> = ({ color = "#EADDC4", linea = C.tinta }) => (
  <g>
    <path d={`M 0 ${SUELO} Q 270 ${SUELO - 10} 540 ${SUELO} T 1080 ${SUELO} L 1080 ${ALTO} L 0 ${ALTO} Z`} fill={color} />
    <path d={`M -10 ${SUELO} Q 270 ${SUELO - 10} 540 ${SUELO} T 1090 ${SUELO}`} fill="none" stroke={linea} strokeWidth={6} strokeLinecap="round" opacity={0.75} />
    {[90, 260, 700, 930].map((x) => (
      <path key={x} d={`M ${x} ${SUELO + 34} l 6 -18 M ${x + 10} ${SUELO + 34} l 2 -22 M ${x + 20} ${SUELO + 34} l -4 -16`} stroke={linea} strokeWidth={4} strokeLinecap="round" opacity={0.35} />
    ))}
  </g>
);

export const Fondo: React.FC<{ tipo?: string }> = ({ tipo = "papel" }) => {
  const f = useCurrentFrame();
  const noche = tipo === "noche";
  const nieve = tipo === "nieve";
  const base = noche ? C.azulNoche : nieve ? C.nieve : C.papel;
  return (
    <AbsoluteFill>
      <svg width={ANCHO} height={ALTO} viewBox={`0 0 ${ANCHO} ${ALTO}`}>
        <defs>
          <radialGradient id="vineta" cx="50%" cy="45%" r="75%">
            <stop offset="60%" stopColor="#000" stopOpacity={0} />
            <stop offset="100%" stopColor="#5A3D1E" stopOpacity={noche ? 0.45 : 0.22} />
          </radialGradient>
          <radialGradient id="luz" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE6B0" stopOpacity={0.95} />
            <stop offset="55%" stopColor="#F4D9A4" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#F4D9A4" stopOpacity={0} />
          </radialGradient>
          <filter id="grano">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <rect width={ANCHO} height={ALTO} fill={base} />
        {noche && (
          <g>
            <rect width={ANCHO} height={ALTO} fill="#2C365F" opacity={0.5} />
            {Array.from({ length: 34 }).map((_, k) => {
              const x = semilla(`x${k}`) * ANCHO;
              const y = 120 + semilla(`y${k}`) * 820;
              const brillo = 0.4 + 0.6 * Math.abs(Math.sin(f * 0.08 + k));
              return <circle key={k} cx={x} cy={y} r={2 + (k % 3)} fill="#FFF6D8" opacity={brillo} />;
            })}
            <circle cx={950} cy={870} r={52} fill="#FFF3CF" />
            <circle cx={972} cy={856} r={46} fill="#2C365F" opacity={0.9} />
            <ellipse cx={540} cy={SUELO - 250} rx={560} ry={560} fill="url(#luz)" />
          </g>
        )}
        {tipo === "campamento" && (
          <g opacity={0.33} fill="#D9C7A4" stroke={C.tinta} strokeWidth={5} strokeLinejoin="round">
            {Array.from({ length: 30 }).map((_, k) => <Estaca key={k} x={k * 38} y={SUELO - 70} h={70 + (k % 3) * 6} />)}
            <path d={`M 40 ${SUELO - 4} L 150 ${SUELO - 150} L 260 ${SUELO - 4} Z`} fill="#E6D6B4" />
            <path d={`M 150 ${SUELO - 150} L 128 ${SUELO - 4} L 172 ${SUELO - 4} Z`} fill={C.madera} />
            <path d={`M 840 ${SUELO - 4} L 950 ${SUELO - 140} L 1060 ${SUELO - 4} Z`} fill="#E6D6B4" />
            <path d={`M 950 ${SUELO - 140} L 930 ${SUELO - 4} L 970 ${SUELO - 4} Z`} fill={C.madera} />
          </g>
        )}
        {tipo === "fuerte" && (
          <g opacity={0.35} fill="#D7CCB6" stroke={C.tinta} strokeWidth={5} strokeLinejoin="round">
            <path d={`M 0 ${SUELO} L 0 ${SUELO - 330} ${Array.from({ length: 14 }).map((_, k) => `L ${k * 80 + 20} ${SUELO - 330} L ${k * 80 + 20} ${SUELO - 360} L ${k * 80 + 60} ${SUELO - 360} L ${k * 80 + 60} ${SUELO - 330}`).join(" ")} L 1080 ${SUELO - 330} L 1080 ${SUELO} Z`} />
            {Array.from({ length: 6 }).map((_, fila) => (
              <path key={fila} d={`M 0 ${SUELO - 55 * (fila + 1)} L 1080 ${SUELO - 55 * (fila + 1)}`} fill="none" strokeWidth={3} />
            ))}
            {Array.from({ length: 6 }).map((_, fila) =>
              Array.from({ length: 9 }).map((__, k) => (
                <line key={`${fila}-${k}`} x1={k * 125 + (fila % 2) * 62} y1={SUELO - 55 * fila} x2={k * 125 + (fila % 2) * 62} y2={SUELO - 55 * (fila + 1)} strokeWidth={3} />
              )),
            )}
            <rect x={780} y={SUELO - 520} width={180} height={520} />
            <path d={`M 770 ${SUELO - 520} L 870 ${SUELO - 600} L 970 ${SUELO - 520} Z`} fill={C.rojo} />
            <rect x={850} y={SUELO - 440} width={40} height={60} rx={20} fill={C.tinta} />
          </g>
        )}
        {nieve && (
          <g>
            {Array.from({ length: 70 }).map((_, k) => {
              const vel = 2 + semilla(`v${k}`) * 3;
              const x = (semilla(`n${k}`) * ANCHO + Math.sin(f * 0.05 + k) * 20) % ANCHO;
              const y = (semilla(`m${k}`) * ALTO + f * vel) % ALTO;
              return <circle key={k} cx={x} cy={y} r={4 + (k % 4) * 2} fill="#fff" stroke="#B9CCDA" strokeWidth={2} />;
            })}
          </g>
        )}
        <Suelo color={noche ? "#232A48" : nieve ? "#FFFFFF" : "#EADDC4"} linea={noche ? "#9AA3C7" : C.tinta} />
        <rect width={ANCHO} height={ALTO} filter="url(#grano)" opacity={noche ? 0.07 : 0.09} />
        <rect width={ANCHO} height={ALTO} fill="url(#vineta)" />
      </svg>
    </AbsoluteFill>
  );
};
