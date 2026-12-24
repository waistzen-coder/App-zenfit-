import { Guion, Timeline } from "../motor/tipos";
import g1 from "./r01-sueldo/guion.json";
import t1 from "./r01-sueldo/timeline.json";
import g2 from "./r02-cerveza/guion.json";
import t2 from "./r02-cerveza/timeline.json";
import g3 from "./r03-guardia/guion.json";
import t3 from "./r03-guardia/timeline.json";
import g4 from "./r04-termopolios/guion.json";
import t4 from "./r04-termopolios/timeline.json";
import g5 from "./r05-banos/guion.json";
import t5 from "./r05-banos/timeline.json";
import g6 from "./r06-alquiler/guion.json";
import t6 from "./r06-alquiler/timeline.json";
import g7 from "./r07-grafitis/guion.json";
import t7 from "./r07-grafitis/timeline.json";
import g8 from "./r08-huelga/guion.json";
import t8 from "./r08-huelga/timeline.json";
import g9 from "./r09-excusas/guion.json";
import t9 from "./r09-excusas/timeline.json";
import g10 from "./r10-vespasiano/guion.json";
import t10 from "./r10-vespasiano/timeline.json";
import g11 from "./r11-juicios/guion.json";
import t11 from "./r11-juicios/timeline.json";
import g12 from "./r12-reclamacion/guion.json";
import t12 from "./r12-reclamacion/timeline.json";
import g13 from "./r13-chantaje/guion.json";
import g14 from "./r14-retrete/guion.json";
import g15 from "./r15-dientes/guion.json";
import g16 from "./r16-momia/guion.json";
import g17 from "./r17-despertador/guion.json";
import g18 from "./r18-jarabes/guion.json";
import g19 from "./r19-pompeya/guion.json";
import g20 from "./r20-peste/guion.json";
import g21 from "./r21-elige/guion.json";
import g22 from "./r22-barco/guion.json";
import t13 from "./r13-chantaje/timeline.json";
import t14 from "./r14-retrete/timeline.json";
import t15 from "./r15-dientes/timeline.json";
import t16 from "./r16-momia/timeline.json";
import t17 from "./r17-despertador/timeline.json";
import t18 from "./r18-jarabes/timeline.json";
import t19 from "./r19-pompeya/timeline.json";
import t20 from "./r20-peste/timeline.json";
import t21 from "./r21-elige/timeline.json";
import t22 from "./r22-barco/timeline.json";

/** Para añadir un reel: crea su carpeta con guion.json, ejecuta voz.py y añádelo aquí. */
export const REELS: { guion: Guion; timeline: Timeline }[] = [
  { guion: g1 as Guion, timeline: t1 as Timeline },
  { guion: g2 as Guion, timeline: t2 as Timeline },
  { guion: g3 as Guion, timeline: t3 as Timeline },
  { guion: g4 as Guion, timeline: t4 as Timeline },
  { guion: g5 as Guion, timeline: t5 as Timeline },
  { guion: g6 as Guion, timeline: t6 as Timeline },
  { guion: g7 as Guion, timeline: t7 as Timeline },
  { guion: g8 as Guion, timeline: t8 as Timeline },
  { guion: g9 as Guion, timeline: t9 as Timeline },
  { guion: g10 as Guion, timeline: t10 as Timeline },
  { guion: g11 as Guion, timeline: t11 as Timeline },
  { guion: g12 as Guion, timeline: t12 as Timeline },
  { guion: g13 as Guion, timeline: t13 as Timeline },
  { guion: g14 as Guion, timeline: t14 as Timeline },
  { guion: g15 as Guion, timeline: t15 as Timeline },
  { guion: g16 as Guion, timeline: t16 as Timeline },
  { guion: g17 as Guion, timeline: t17 as Timeline },
  { guion: g18 as Guion, timeline: t18 as Timeline },
  { guion: g19 as Guion, timeline: t19 as Timeline },
  { guion: g20 as Guion, timeline: t20 as Timeline },
  { guion: g21 as Guion, timeline: t21 as Timeline },
  { guion: g22 as Guion, timeline: t22 as Timeline },
];
