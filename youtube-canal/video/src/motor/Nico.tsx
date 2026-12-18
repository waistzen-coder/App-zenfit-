import React from "react";
import { C } from "./tema";

/**
 * Nico y el resto de monigotes. Esqueleto articulado visto de frente.
 *
 * Ángulos de extremidades en grados, medidos desde "colgando hacia abajo" (0)
 * y creciendo hacia FUERA del cuerpo: 90 = en horizontal hacia fuera,
 * 180 = hacia arriba, negativos = cruzando por delante del cuerpo.
 * [hombro→codo, codo→mano] y [cadera→rodilla, rodilla→pie].
 */
type Ang = [number, number];
interface Pose {
  bd: Ang; bi: Ang; pd: Ang; pi: Ang;
  torso?: number; cabeza?: number; salto?: number; dx?: number;
  objeto?: number; // giro del objeto de la mano derecha (jarra al beber)
}

const MUSLO = 55, ESPINILLA = 52, PIERNA = MUSLO + ESPINILLA;
const TORSO = 100, BRAZO = 52, ANTEBRAZO = 50, CABEZA = 62;
const TRAZO = 10;

const rad = (g: number) => (g * Math.PI) / 180;
const punto = (x: number, y: number, lado: number, ang: number, largo: number) => ({
  x: x + lado * Math.sin(rad(ang)) * largo,
  y: y + Math.cos(rad(ang)) * largo,
});

export const POSES = [
  "quieto", "saludar", "senalar", "senalar_arriba", "pensar", "sorpresa", "celebrar", "musculos",
  "triste", "cansado", "bolsa", "jarra", "beber", "brindar", "escribir", "brazos_cruzados", "frio",
  "encoger", "moler", "apoyado", "antorcha", "tocar_palo", "andar", "sentado", "cepillar", "soplar",
] as const;

export const pose = (nombre: string, f: number): Pose => {
  const s = Math.sin(f * 0.25);
  const respira = Math.sin(f / 14) * 1.5;
  const base: Pose = { bd: [12, 8], bi: [12, 8], pd: [7, 4], pi: [7, 4], salto: respira };
  switch (nombre) {
    case "saludar": return { ...base, bd: [105, 158 + 22 * Math.sin(f * 0.45)] };
    case "senalar": return { ...base, bd: [95, 95] };
    case "senalar_arriba": return { ...base, bd: [100, 170], salto: Math.abs(Math.sin(f * 0.18)) * 6 };
    case "pensar": return { ...base, bd: [40, -150], bi: [26, -78], cabeza: 7 + Math.sin(f / 20) * 2 };
    case "sorpresa": return { ...base, bd: [110, 165], bi: [110, 165], pd: [12, 6], pi: [12, 6] };
    case "celebrar": return { ...base, bd: [115 + 8 * s, 160], bi: [115 - 8 * s, 160], salto: Math.abs(Math.sin(f * 0.22)) * 28 };
    case "musculos": return { ...base, bd: [95, 175], bi: [95, 175] };
    case "triste": return { ...base, bd: [4, 2], bi: [4, 2], pd: [5, 3], pi: [5, 3], torso: 4, cabeza: 12 };
    case "cansado": return { ...base, bd: [5, 2], bi: [5, 2], pd: [16, -2], pi: [16, -2], torso: 8, cabeza: 15, salto: -8 + respira };
    case "bolsa": return { ...base, bd: [45, 135] };
    case "jarra": return { ...base, bd: [38, 128] };
    case "beber": return { ...base, bd: [28, -165], cabeza: -10, objeto: -55 };
    case "brindar": return { ...base, bd: [105, 165], bi: [20, 10], salto: Math.abs(Math.sin(f * 0.2)) * 14 };
    case "escribir": return { ...base, bd: [35, -95 + 8 * Math.sin(f * 0.6)], bi: [32, -70], cabeza: 10 };
    case "brazos_cruzados": return { ...base, bd: [22, -96], bi: [22, -90] };
    case "frio": return { ...base, bd: [26, -118], bi: [26, -112], pd: [4, 2], pi: [4, 2], dx: Math.sin(f * 2.3) * 3 };
    case "encoger": return { ...base, bd: [48, 150], bi: [48, 150], cabeza: Math.sin(f / 10) * 5 };
    case "moler": return { ...base, bd: [70, 105 + 35 * Math.sin(f * 0.3)], bi: [55, 100 - 35 * Math.sin(f * 0.3)], torso: 6 };
    case "apoyado": return { ...base, bd: [60, 150], bi: [8, 4], torso: 4, cabeza: 20 + Math.sin(f / 18) * 3 };
    case "antorcha": return { ...base, bd: [65, 150] };
    case "tocar_palo": return { ...base, bd: [78, 82 + Math.sin(f * 0.15) * 4] };
    case "soplar": return { ...base, bd: [110, -123], bi: [40, -120], cabeza: -6 };
    case "cepillar": return { ...base, bd: [110, -123 + 14 * Math.sin(f * 0.9)], bi: [40, 100] };
    case "sentado": return { ...base, bd: [28, 62], bi: [28, 62], pd: [84, 4], pi: [84, 4], salto: -22 + respira * 0.5 };
    case "andar": return { ...base, pd: [10 + 14 * s, 4 + 14 * s], pi: [10 - 14 * s, 4 - 14 * s], bd: [14 - 10 * s, 8], bi: [14 + 10 * s, 8], salto: Math.abs(s) * 7 };
    default: return base;
  }
};

const TUNICAS: Record<string, string> = {
  tunica: C.rojo, tunica_azul: C.azul, tunica_marron: C.madera, tunica_blanca: C.papelClaro,
  tunica_morada: "#6B3F8E", tunica_verde: C.verde, tunica_negra: "#3A3632",
};

// ---------------------------------------------------------------- Cara
const Ojo: React.FC<{ x: number; tipo: string; parpado: number; lado: number }> = ({ x, tipo, parpado, lado }) => {
  const y = 4;
  if (tipo === "feliz_cerrado") return <path d={`M ${x - 10} ${y + 2} Q ${x} ${y - 12} ${x + 10} ${y + 2}`} stroke={C.tinta} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (tipo === "cerrado") return <path d={`M ${x - 10} ${y} Q ${x} ${y + 10} ${x + 10} ${y}`} stroke={C.tinta} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (tipo === "asco") return <path d={`M ${x - 8 * lado} ${y - 7} L ${x + 6 * lado} ${y} L ${x - 8 * lado} ${y + 7}`} stroke={C.tinta} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  if (tipo === "medio") return (
    <g>
      <ellipse cx={x} cy={y + 3} rx={7.5} ry={6} fill={C.tinta} />
      <line x1={x - 11} y1={y - 2} x2={x + 11} y2={y - 2} stroke={C.tinta} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
  if (tipo === "grande") return (
    <g>
      <circle cx={x} cy={y - 2} r={14 * Math.max(0.3, parpado)} fill="#fff" stroke={C.tinta} strokeWidth={4} />
      <circle cx={x + 2} cy={y} r={6.5} fill={C.tinta} />
    </g>
  );
  const grande = false;
  const dy = tipo === "arriba" ? -6 : 0;
  return <ellipse cx={x + (tipo === "arriba" ? 4 : 0)} cy={y + dy} rx={grande ? 9 : 7.5} ry={(grande ? 13 : 10.5) * parpado} fill={C.tinta} />;
};

interface Cara { ojos: string; cejas: [number, number] | null; cejaY?: number; boca: string; extra?: string[] }
const CARAS: Record<string, Cara> = {
  feliz: { ojos: "punto", cejas: [0, 0], boca: "sonrisa" },
  muy_feliz: { ojos: "feliz_cerrado", cejas: [-3, -3], boca: "abierta", extra: ["mejillas"] },
  orgulloso: { ojos: "feliz_cerrado", cejas: [-2, -2], boca: "sonrisa", extra: ["mejillas"] },
  serio: { ojos: "punto", cejas: [4, 1], boca: "linea" },
  sorpresa: { ojos: "grande", cejas: [-9, -9], cejaY: -20, boca: "o" },
  asustado: { ojos: "grande", cejas: [-10, -4], cejaY: -20, boca: "ondulada", extra: ["sudor"] },
  triste: { ojos: "punto", cejas: [-7, 3], boca: "triste" },
  preocupado: { ojos: "punto", cejas: [-7, 2], boca: "ondulada", extra: ["sudor"] },
  pensativo: { ojos: "arriba", cejas: [0, -6], boca: "lado" },
  cansado: { ojos: "medio", cejas: [-3, 2], boca: "linea", extra: ["sudor"] },
  dormido: { ojos: "cerrado", cejas: [0, 0], boca: "o_peq", extra: ["zzz"] },
  enfadado: { ojos: "punto", cejas: [8, -4], boca: "triste", extra: ["rabia"] },
  concentrado: { ojos: "punto", cejas: [5, 2], boca: "lengua" },
  frio: { ojos: "punto", cejas: [-6, 2], boca: "dientes", extra: ["mejillas_azules"] },
  asco: { ojos: "asco", cejas: [5, -3], boca: "ondulada", extra: ["mejillas_verdes"] },
  sonrisa_dientes: { ojos: "feliz_cerrado", cejas: [-4, -4], boca: "grande_dientes", extra: ["mejillas", "destello"] },
};

const Boca: React.FC<{ tipo: string; x: number }> = ({ tipo, x }) => {
  const y = 32;
  const t = { stroke: C.tinta, strokeWidth: 6, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (tipo) {
    case "sonrisa": return <path d={`M ${x - 17} ${y - 6} Q ${x} ${y + 12} ${x + 17} ${y - 6}`} {...t} />;
    case "abierta": return (
      <g>
        <path d={`M ${x - 22} ${y - 8} Q ${x} ${y + 30} ${x + 22} ${y - 8} Z`} fill={C.tinta} stroke={C.tinta} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={x + 2} cy={y + 9} rx={9} ry={5} fill="#E06A6A" />
      </g>
    );
    case "linea": return <path d={`M ${x - 13} ${y} L ${x + 13} ${y}`} {...t} />;
    case "o": return <ellipse cx={x} cy={y + 3} rx={10} ry={13} fill={C.tinta} />;
    case "o_peq": return <ellipse cx={x} cy={y} rx={5} ry={6} fill={C.tinta} />;
    case "triste": return <path d={`M ${x - 15} ${y + 7} Q ${x} ${y - 8} ${x + 15} ${y + 7}`} {...t} />;
    case "ondulada": return <path d={`M ${x - 18} ${y} q 6 -7 12 0 q 6 7 12 0 q 6 -7 12 0`} {...t} />;
    case "lado": return <path d={`M ${x - 4} ${y + 2} L ${x + 15} ${y - 4}`} {...t} />;
    case "lengua": return (
      <g>
        <path d={`M ${x - 14} ${y} L ${x + 14} ${y}`} {...t} />
        <path d={`M ${x + 2} ${y} q 6 12 12 0`} fill="#E06A6A" stroke={C.tinta} strokeWidth={4} />
      </g>
    );
    case "grande_dientes": return (
      <g>
        <path d={`M ${x - 32} ${y - 10} L ${x + 32} ${y - 10} Q ${x + 30} ${y + 24} ${x} ${y + 26} Q ${x - 30} ${y + 24} ${x - 32} ${y - 10} Z`} fill="#fff" stroke={C.tinta} strokeWidth={5} strokeLinejoin="round" />
        {[-18, -6, 6, 18].map((d) => <line key={d} x1={x + d} y1={y - 10} x2={x + d} y2={y + 6} stroke={C.tinta} strokeWidth={3} />)}
        <path d={`M ${x - 29} ${y + 4} Q ${x} ${y + 9} ${x + 29} ${y + 4}`} fill="none" stroke={C.tinta} strokeWidth={3} />
      </g>
    );
    case "dientes": return (
      <g>
        <rect x={x - 18} y={y - 8} width={36} height={16} rx={5} fill="#fff" stroke={C.tinta} strokeWidth={5} />
        <path d={`M ${x - 18} ${y} l 6 -5 l 6 5 l 6 -5 l 6 5 l 6 -5 l 6 5`} {...t} strokeWidth={3} />
      </g>
    );
    default: return null;
  }
};

const Cabeza: React.FC<{ expresion: string; equipo: string[]; f: number; sem: number }> = ({ expresion, equipo, f, sem }) => {
  const cara = CARAS[expresion] ?? CARAS.feliz;
  const mira = 6;
  const periodo = 96 + Math.round(sem * 50);
  const fase = (f + Math.round(sem * 80)) % periodo;
  const parpado = fase < 4 ? 0.15 : 1;
  const cejaY = cara.cejaY ?? -16;
  const tiene = (e: string) => equipo.includes(e);
  return (
    <g>
      {tiene("capucha") && <circle r={CABEZA + 10} fill={C.madera} stroke={C.tinta} strokeWidth={TRAZO} />}
      <circle r={CABEZA} fill={C.piel} stroke={C.tinta} strokeWidth={TRAZO} />
      {tiene("barba_roja") && (
        <path d="M -56 4 Q -58 70 0 76 Q 58 70 56 4 Q 36 44 0 46 Q -36 44 -56 4 Z" fill="#C8692E" stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
      )}
      {tiene("barba_gris") && (
        <path d="M -54 8 Q -56 74 0 80 Q 56 74 54 8 Q 34 48 0 50 Q -34 48 -54 8 Z" fill="#D6D3CC" stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
      )}
      {cara.extra?.includes("mejillas") && (
        <g fill="#F2A0A0" opacity={0.6}><circle cx={-36 + mira} cy={24} r={10} /><circle cx={38 + mira} cy={24} r={10} /></g>
      )}
      {cara.extra?.includes("mejillas_azules") && (
        <g fill="#8EC5F0" opacity={0.7}><circle cx={-36 + mira} cy={24} r={11} /><circle cx={38 + mira} cy={24} r={11} /></g>
      )}
      {cara.extra?.includes("mejillas_verdes") && (
        <g fill="#9BD07A" opacity={0.7}><circle cx={-36 + mira} cy={24} r={11} /><circle cx={38 + mira} cy={24} r={11} /></g>
      )}
      {cara.extra?.includes("rabia") && (
        <path d="M 30 -44 l 8 8 m 0 -8 l -8 8" stroke={C.rojo} strokeWidth={5} strokeLinecap="round" transform="translate(4 0)" />
      )}
      <Ojo x={-21 + mira} tipo={cara.ojos} parpado={parpado} lado={-1} />
      <Ojo x={21 + mira} tipo={cara.ojos} parpado={parpado} lado={1} />
      {cara.cejas && (
        <g stroke={C.tinta} strokeWidth={6} strokeLinecap="round">
          <line x1={-33 + mira} y1={cejaY + cara.cejas[1]} x2={-11 + mira} y2={cejaY + cara.cejas[0]} />
          <line x1={11 + mira} y1={cejaY + cara.cejas[0]} x2={33 + mira} y2={cejaY + cara.cejas[1]} />
        </g>
      )}
      <Boca tipo={cara.boca} x={mira} />
      {cara.extra?.includes("destello") && (
        <g transform={`translate(${mira + 50} 30) rotate(${f * 4}) scale(${0.75 + Math.abs(Math.sin(f * 0.18)) * 0.5})`}>
          <path d="M 0 -26 L 6 -6 L 26 0 L 6 6 L 0 26 L -6 6 L -26 0 L -6 -6 Z" fill="#fff" stroke={C.oro} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      {cara.extra?.includes("sudor") && (
        <path d="M 60 -22 q -9 14 0 18 q 9 -4 0 -18 Z" fill="#8EC5F0" stroke={C.tinta} strokeWidth={3} transform={`translate(0 ${(f % 40) * 0.4})`} />
      )}
      {tiene("vendas") && (
        <g>
          <path d="M -60 -34 Q 0 -52 60 -34 L 60 -18 Q 0 -36 -60 -18 Z" fill="#fff" stroke={C.tinta} strokeWidth={5} />
          <g transform="translate(-40 36) rotate(-20)">
            <rect x={-14} y={-6} width={28} height={12} rx={3} fill="#F3D7B0" stroke={C.tinta} strokeWidth={3} />
          </g>
        </g>
      )}
      <Casco equipo={equipo} f={f} />
      {tiene("espejo_medico") && (
        <g stroke={C.tinta} strokeLinejoin="round">
          <path d="M -60 -36 Q 0 -58 60 -36" fill="none" strokeWidth={10} />
          <path d="M -60 -36 Q 0 -58 60 -36" fill="none" stroke="#9A9A9A" strokeWidth={4} />
          <circle cx={-6} cy={-58} r={26} fill="#DCE6EC" strokeWidth={6} />
          <circle cx={-6} cy={-58} r={7} fill={C.tinta} strokeWidth={0} />
          <path d="M -22 -68 Q -16 -78 -4 -80" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
      {tiene("cigarro") && (
        <g stroke={C.tinta} strokeLinejoin="round">
          <rect x={mira + 14} y={24} width={62} height={13} rx={3} fill="#fff" strokeWidth={4} />
          <rect x={mira + 66} y={24} width={12} height={13} rx={3} fill={Math.sin(f * 0.3) > 0 ? "#FF7A1A" : "#E0451F"} strokeWidth={4} />
          {[0, 1, 2].map((k) => {
            const t = ((f + k * 16) % 48) / 48;
            return <circle key={k} cx={mira + 80 + Math.sin(t * 7 + k) * 12} cy={20 - t * 110} r={8 + t * 16} fill="#E4E4E4" strokeWidth={3} opacity={0.85 - t * 0.85} />;
          })}
        </g>
      )}
      {cara.extra?.includes("zzz") && (
        <g fontFamily="Arial Black, sans-serif" fontWeight={900} fill={C.tinta}>
          {[0, 1, 2].map((k) => {
            const t = ((f + k * 20) % 60) / 60;
            return (
              <text key={k} x={60 + t * 50} y={-70 - t * 90} fontSize={30 + k * 8} opacity={1 - t}>z</text>
            );
          })}
        </g>
      )}
    </g>
  );
};

const Casco: React.FC<{ equipo: string[]; f: number }> = ({ equipo, f }) => {
  const tipo = equipo.find((e) => e.startsWith("casco") || e === "sombrero" || e === "corona" || e === "gorra_tudor" || e === "gorra_obrera");
  if (!tipo) return null;
  if (tipo === "corona") {
    return (
      <g stroke={C.tinta} strokeWidth={7} strokeLinejoin="round">
        <path d="M -58 -44 L -68 -124 L -32 -86 L 0 -136 L 32 -86 L 68 -124 L 58 -44 Z" fill={C.oro} />
        <rect x={-62} y={-64} width={124} height={22} rx={6} fill={C.oroClaro} />
        {[-32, 0, 32].map((x) => <circle key={x} cx={x} cy={-53} r={7} fill={C.rojo} strokeWidth={3} />)}
        {[[-68, -124], [0, -136], [68, -124]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={10} fill={C.oroClaro} strokeWidth={5} />)}
      </g>
    );
  }
  if (tipo === "gorra_obrera") {
    return (
      <g stroke={C.tinta} strokeWidth={7} strokeLinejoin="round">
        <path d="M -60 -40 Q -62 -96 0 -100 Q 58 -98 64 -56 Q 100 -50 112 -36 Q 80 -30 52 -36 Z" fill="#6E6A62" />
        <path d="M -40 -70 Q 0 -86 40 -72" fill="none" strokeWidth={3} opacity={0.5} />
      </g>
    );
  }
  if (tipo === "gorra_tudor") {
    return (
      <g stroke={C.tinta} strokeWidth={7} strokeLinejoin="round">
        <path d={`M 34 -86 Q 84 -150 ${128 + Math.sin(f / 9) * 5} -118 Q 90 -108 54 -74 Z`} fill="#fff" />
        <ellipse cx={6} cy={-66} rx={90} ry={20} fill="#2B2530" transform="rotate(-7)" />
        <path d="M -46 -72 Q -40 -108 6 -110 Q 52 -108 58 -78 Z" fill="#2B2530" />
        <circle cx={40} cy={-84} r={8} fill={C.oro} strokeWidth={3} />
      </g>
    );
  }
  if (tipo === "sombrero") {
    return (
      <g stroke={C.tinta} strokeWidth={7} strokeLinejoin="round">
        <path d="M -50 -40 Q -46 -104 0 -106 Q 46 -104 50 -40 Z" fill={C.maderaClara} />
        <ellipse cx={0} cy={-40} rx={104} ry={18} fill={C.maderaClara} />
        <path d="M -48 -52 Q 0 -60 48 -52" fill="none" stroke={C.rojo} strokeWidth={8} />
      </g>
    );
  }
  const penacho =
    tipo === "casco_centurion" ? (
      <g>
        <path d="M -92 -66 Q 0 -176 92 -66 Q 70 -78 70 -72 Q 0 -134 -70 -72 Q -70 -78 -92 -66 Z" fill={C.rojo} stroke={C.tinta} strokeWidth={7} strokeLinejoin="round" />
        {[-50, -25, 0, 25, 50].map((x) => (
          <line key={x} x1={x * 0.8} y1={-88} x2={x * 1.15} y2={-118 + Math.abs(x) * 0.45} stroke={C.rojoOscuro} strokeWidth={4} strokeLinecap="round" />
        ))}
      </g>
    ) : tipo === "casco_penacho" ? (
      <path d={`M 6 -84 Q 40 -158 ${92 + Math.sin(f / 9) * 4} -128 Q 52 -126 26 -82 Z`} fill={C.oroClaro} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
    ) : (
      <g>
        <path d="M -17 -82 Q -12 -140 0 -142 Q 12 -140 17 -82 Z" fill={C.rojo} stroke={C.tinta} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -6 -90 L -4 -128 M 6 -90 L 4 -128" stroke={C.rojoOscuro} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  return (
    <g strokeLinejoin="round">
      {penacho}
      <path d="M -68 -26 C -68 -106, 68 -106, 68 -26 Z" fill={C.hierro} stroke={C.tinta} strokeWidth={9} />
      <path d="M -40 -70 Q 0 -92 40 -70" fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
      <rect x={-74} y={-36} width={148} height={14} rx={7} fill="#AFAAA0" stroke={C.tinta} strokeWidth={7} />
      <path d="M 54 -26 L 72 -26 L 68 20 Q 62 30 54 20 Z" fill={C.hierro} stroke={C.tinta} strokeWidth={6} />
      <path d="M -54 -26 L -72 -26 L -68 20 Q -62 30 -54 20 Z" fill={C.hierro} stroke={C.tinta} strokeWidth={6} />
    </g>
  );
};

// ---------------------------------------------------------------- Objetos en las manos
const Linea: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; color: string; ancho: number }> = ({ a, b, color, ancho }) => (
  <g strokeLinecap="round">
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.tinta} strokeWidth={ancho + 7} />
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={ancho} />
  </g>
);

const Llama: React.FC<{ x: number; y: number; f: number; esc?: number }> = ({ x, y, f, esc = 1 }) => {
  const w = Math.sin(f * 0.7) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${esc})`}>
      <circle r={60 + Math.sin(f * 0.5) * 4} fill={C.oroClaro} opacity={0.25} />
      <path d={`M -20 0 Q -24 -34 ${w} -62 Q 24 -34 20 0 Q 0 12 -20 0 Z`} fill={C.oro} stroke={C.tinta} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M -9 -2 Q -10 -22 ${w * 0.6} -38 Q 10 -22 9 -2 Q 0 5 -9 -2 Z`} fill={C.rojo} />
    </g>
  );
};

// ---------------------------------------------------------------- Nico
export interface NicoProps {
  x: number; suelo: number; escala?: number; pose?: string; expresion?: string; equipo?: string[];
  mirar?: "izq" | "der"; f: number; id?: string; aplastar?: number;
}

export const Nico: React.FC<NicoProps> = ({ x, suelo, escala = 1.5, pose: nombre = "quieto", expresion = "feliz", equipo = [], mirar = "der", f, id = "nico", aplastar = 0 }) => {
  const sem = [...id].reduce((a, c) => a + c.charCodeAt(0), 0) % 100 / 100;
  const p = pose(nombre, f);
  const dir = mirar === "izq" ? -1 : 1;
  const cadera = { x: p.dx ?? 0, y: -PIERNA - (p.salto ?? 0) };
  const rodD = punto(cadera.x + 12, cadera.y, 1, p.pd[0], MUSLO);
  const pieD = punto(rodD.x, rodD.y, 1, p.pd[1], ESPINILLA);
  const rodI = punto(cadera.x - 12, cadera.y, -1, p.pi[0], MUSLO);
  const pieI = punto(rodI.x, rodI.y, -1, p.pi[1], ESPINILLA);
  // En el marco del torso (cadera en 0,0)
  const hombro = { x: 0, y: -TORSO + 16 };
  const codoD = punto(hombro.x + 6, hombro.y, 1, p.bd[0], BRAZO);
  const manoD = punto(codoD.x, codoD.y, 1, p.bd[1], ANTEBRAZO);
  const codoI = punto(hombro.x - 6, hombro.y, -1, p.bi[0], BRAZO);
  const manoI = punto(codoI.x, codoI.y, -1, p.bi[1], ANTEBRAZO);
  const cuello = { x: 0, y: -TORSO - 54 };
  const tunica = equipo.find((e) => e in TUNICAS);
  const tiene = (e: string) => equipo.includes(e);
  const sy = 1 - aplastar * 0.12;
  const sx = 1 + aplastar * 0.08;
  const extremidad = (a: { x: number; y: number }, b: { x: number; y: number }, c: { x: number; y: number }) => (
    <path d={`M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y}`} fill="none" stroke={C.tinta} strokeWidth={TRAZO} strokeLinecap="round" strokeLinejoin="round" />
  );
  const dirAntebrazo = { x: manoD.x - codoD.x, y: manoD.y - codoD.y };
  const largoAnt = Math.hypot(dirAntebrazo.x, dirAntebrazo.y) || 1;
  const unidad = { x: dirAntebrazo.x / largoAnt, y: dirAntebrazo.y / largoAnt };

  return (
    <g transform={`translate(${x} ${suelo}) scale(${dir * escala * sx} ${escala * sy})`}>
      <ellipse cx={0} cy={4} rx={62} ry={11} fill={C.tinta} opacity={0.13} />
      {/* piernas */}
      {extremidad({ x: cadera.x + 12, y: cadera.y }, rodD, pieD)}
      {extremidad({ x: cadera.x - 12, y: cadera.y }, rodI, pieI)}
      <path d={`M ${pieD.x - 2} ${pieD.y} l 16 0`} stroke={C.tinta} strokeWidth={TRAZO + 2} strokeLinecap="round" />
      <path d={`M ${pieI.x + 2} ${pieI.y} l -16 0`} stroke={C.tinta} strokeWidth={TRAZO + 2} strokeLinecap="round" />
      <g transform={`translate(${cadera.x} ${cadera.y}) rotate(${p.torso ?? 0})`}>
        {tiene("capa") && <path d="M -30 -94 L 30 -94 L 64 40 Q 0 52 -64 40 Z" fill={C.rojoOscuro} stroke={C.tinta} strokeWidth={7} strokeLinejoin="round" />}
        <line x1={0} y1={0} x2={0} y2={-TORSO} stroke={C.tinta} strokeWidth={TRAZO} strokeLinecap="round" />
        {tunica && (
          <g strokeLinejoin="round">
            <path d="M -26 -96 L 26 -96 L 46 22 Q 0 34 -46 22 Z" fill={TUNICAS[tunica]} stroke={C.tinta} strokeWidth={8} />
            <path d="M -34 -16 Q 0 -10 34 -16" fill="none" stroke={C.madera} strokeWidth={9} />
            <path d="M -34 -16 Q 0 -10 34 -16" fill="none" stroke={C.tinta} strokeWidth={2} opacity={0.5} />
            <rect x={-8} y={-20} width={16} height={11} rx={2} fill={C.oro} stroke={C.tinta} strokeWidth={3} />
          </g>
        )}
        <g transform={`translate(${cuello.x} ${cuello.y}) rotate(${p.cabeza ?? 0} 0 50)`}>
          <Cabeza expresion={expresion} equipo={equipo} f={f} sem={sem} />
        </g>
        {/* objetos detrás de la mano derecha */}
        {tiene("lanza") && (
          <g>
            <Linea a={{ x: manoD.x, y: manoD.y + 150 }} b={{ x: manoD.x, y: manoD.y - 220 }} color={C.madera} ancho={8} />
            <path d={`M ${manoD.x - 13} ${manoD.y - 218} L ${manoD.x + 13} ${manoD.y - 218} L ${manoD.x} ${manoD.y - 278} Z`} fill={C.hierro} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
          </g>
        )}
        {tiene("antorcha") && (
          <g>
            <Linea a={{ x: manoD.x, y: manoD.y + 40 }} b={{ x: manoD.x, y: manoD.y - 60 }} color={C.madera} ancho={11} />
            <Llama x={manoD.x} y={manoD.y - 62} f={f} esc={0.9} />
          </g>
        )}
        {tiene("vara") && (
          <Linea a={manoD} b={{ x: manoD.x + unidad.x * 120, y: manoD.y + unidad.y * 120 }} color={C.maderaClara} ancho={8} />
        )}
        {tiene("espada") && (
          <g>
            <Linea a={manoD} b={{ x: manoD.x + unidad.x * 90, y: manoD.y + unidad.y * 90 }} color={C.hierro} ancho={10} />
          </g>
        )}
        {/* brazos */}
        {extremidad({ x: hombro.x - 6, y: hombro.y }, codoI, manoI)}
        {extremidad({ x: hombro.x + 6, y: hombro.y }, codoD, manoD)}
        {/* objetos delante */}
        {tiene("escudo") && (
          <g transform={`translate(${manoI.x - 4} ${manoI.y - 26})`} strokeLinejoin="round">
            <rect x={-62} y={-84} width={124} height={168} rx={18} fill={C.rojo} stroke={C.tinta} strokeWidth={8} />
            <rect x={-50} y={-72} width={100} height={144} rx={12} fill="none" stroke={C.oro} strokeWidth={5} />
            <path d="M 0 -64 L -10 -28 L 8 -28 L -4 0 M 0 64 L 10 28 L -8 28 L 4 0" stroke={C.oro} strokeWidth={6} fill="none" strokeLinecap="round" />
            <circle r={19} fill={C.oroClaro} stroke={C.tinta} strokeWidth={6} />
          </g>
        )}
        {tiene("tablilla") && (
          <g transform={`translate(${manoI.x + 10} ${manoI.y - 18}) rotate(-12)`}>
            <rect x={-44} y={-32} width={88} height={64} rx={6} fill={C.maderaClara} stroke={C.tinta} strokeWidth={6} />
            {[-14, 0, 14].map((y) => <line key={y} x1={-30} y1={y} x2={26} y2={y} stroke={C.tinta} strokeWidth={3} opacity={0.6} />)}
          </g>
        )}
        {tiene("bolsa") && (
          <g transform={`translate(${manoD.x} ${manoD.y + 26})`}>
            <path d="M -30 -6 Q -44 44 0 46 Q 44 44 30 -6 Q 0 -20 -30 -6 Z" fill={C.madera} stroke={C.tinta} strokeWidth={6} />
            <path d="M -16 -14 L 16 -14" stroke={C.tinta} strokeWidth={6} strokeLinecap="round" />
            <circle cx={0} cy={18} r={13} fill={C.oro} stroke={C.tinta} strokeWidth={4} />
            <text x={0} y={25} textAnchor="middle" fontSize={20} fontWeight={900} fill={C.tinta} fontFamily="Arial Black, sans-serif">D</text>
          </g>
        )}
        {tiene("cepillo") && (
          <g transform={`translate(${manoD.x} ${manoD.y}) rotate(-12)`} strokeLinejoin="round">
            <rect x={-30} y={-8} width={110} height={16} rx={8} fill="#5BB5E8" stroke={C.tinta} strokeWidth={5} />
            <rect x={-30} y={-24} width={30} height={18} rx={3} fill="#fff" stroke={C.tinta} strokeWidth={4} />
            {[-24, -16, -8].map((x) => <line key={x} x1={x} y1={-22} x2={x} y2={-8} stroke={C.tinta} strokeWidth={2} />)}
          </g>
        )}
        {tiene("cerbatana") && (
          <g strokeLinejoin="round">
            <g transform={`translate(${manoD.x} ${manoD.y}) rotate(-12)`}>
              <rect x={-24} y={-9} width={120} height={18} rx={6} fill="#C9975E" stroke={C.tinta} strokeWidth={5} />
            </g>
            {[0, 1, 2].map((k) => {
              const t = ((f * 1.2 + k * 14) % 42) / 42;
              return <circle key={k} cx={manoD.x + 100 + t * 260} cy={manoD.y - 22 - t * 120} r={9} fill="#7CB342" stroke={C.tinta} strokeWidth={3} opacity={t < 0.9 ? 1 : 0} />;
            })}
          </g>
        )}
        {tiene("cuchara") && (
          <g stroke={C.tinta} strokeLinejoin="round" strokeLinecap="round">
            <Linea a={manoD} b={{ x: manoD.x + unidad.x * 62, y: manoD.y + unidad.y * 62 }} color={C.hierro} ancho={8} />
            <g transform={`translate(${manoD.x + unidad.x * 84} ${manoD.y + unidad.y * 84}) rotate(${(Math.atan2(unidad.y, unidad.x) * 180) / Math.PI})`}>
              <ellipse rx={26} ry={16} fill={C.hierro} strokeWidth={5} />
              <ellipse cx={2} cy={2} rx={17} ry={9} fill="#7A3B1E" strokeWidth={0} />
            </g>
            {(() => {
              const t = (f % 30) / 30;
              return <path d={`M ${manoD.x + unidad.x * 88} ${manoD.y + unidad.y * 88 + 16 + t * 60} q -7 12 0 16 q 7 -4 0 -16 Z`} fill="#7A3B1E" strokeWidth={2} opacity={1 - t} />;
            })()}
          </g>
        )}
        {tiene("vaso_pis") && (
          <g transform={`translate(${manoI.x - 6} ${manoI.y - 30})`} strokeLinejoin="round">
            <path d="M -30 -40 L 30 -40 L 22 40 L -22 40 Z" fill="#F2D04B" stroke={C.tinta} strokeWidth={6} />
            <ellipse cx={0} cy={-40} rx={30} ry={7} fill="#F8E27A" stroke={C.tinta} strokeWidth={4} />
            <line x1={-16} y1={-28} x2={-12} y2={30} stroke="#fff" strokeWidth={5} opacity={0.55} strokeLinecap="round" />
            {[0, 1, 2].map((k) => <circle key={k} cx={-6 + k * 9} cy={20 - ((f * 1.5 + k * 13) % 50)} r={3.5} fill="#fff" opacity={0.7} />)}
          </g>
        )}
        {tiene("jarra") && (
          <g transform={`translate(${manoD.x + 8} ${manoD.y - 6}) rotate(${p.objeto ?? 0})`}>
            <path d="M 22 -18 Q 46 -16 44 6 Q 42 24 22 20" fill="none" stroke={C.tinta} strokeWidth={8} />
            <rect x={-24} y={-32} width={48} height={62} rx={8} fill={C.oro} stroke={C.tinta} strokeWidth={6} />
            <path d="M -28 -30 q 7 -16 15 -4 q 8 -14 15 -2 q 8 -12 16 2 L 18 -24 L -24 -24 Z" fill="#fff" stroke={C.tinta} strokeWidth={5} strokeLinejoin="round" />
            <line x1={-10} y1={-14} x2={-10} y2={20} stroke="#fff" strokeWidth={5} opacity={0.6} strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
};
