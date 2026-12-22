  // ───────────── piezas de los episodios virales (dibujo en piezas-viral.mjs) ─────────────
  const VIRAL = {
    bote2({ o, g, t }) {
      const p = pop(t, o.t0, 0.36);
      setOp(g.root, p.o * popOut(t, o.t1, 0.2));
      const cae = 1 - EZ.o(clamp((t - o.t0) / 0.16));
      g.root.setAttribute("transform", `translate(${o.x} ${f2(1450 - 160 * cae)}) scale(${f2(p.s * (o.s || 1))})`);
    },
    persiana({ o, g, t }) {
      setOp(g.root, t >= o.t0 && t < o.t1 ? 1 : 0);
      const u = clamp((t - o.t0) / 0.2);
      const reb = u >= 1 ? -26 * Math.exp(-(t - o.t0 - 0.2) * 9) * Math.abs(Math.sin((t - o.t0 - 0.2) * 17)) : 0;
      document.getElementById(`o${o.i}-hoja`).setAttribute("transform", `translate(0 ${f2(-964 * (1 - EZ.i(u)) + reb)})`);
    },
    cartel({ o, g, t }) {
      setOp(g.root, t >= o.t0 && t < o.t1 ? 1 : 0);
      const u = t - o.t0;
      const cae = 1 - EZ.o(clamp(u / 0.18));
      const rot = u > 0 ? 13 * Math.exp(-u * 2.2) * Math.cos(u * 9) : 0;
      g.root.setAttribute("transform", `translate(${o.x} ${f2(o.y - 260 * cae)}) rotate(${f2(rot)})`);
    },
    luces({ o, g, t, vis }) {
      setOp(g.root, vis);
      const ls = g.luces || (g.luces = [...g.root.querySelectorAll(".luz")]);
      ls.forEach((e, k) => setOp(e, 0.4 + 0.6 * (Math.sin(t * 5 + (k % 5) * 1.26) > -0.2 ? 1 : 0)));
    },
    // copos en coordenadas de pantalla, con algo de arrastre al moverse la cámara
    nieve({ o, g, t, c }) {
      const on = (o.tramosR || (o.tramosR = rangos(o.tramos))).some(([a, b]) => t >= a && t < b);
      setOp(g.root, on ? 1 : 0);
      if (!on) return;
      g.root.setAttribute("transform", `translate(${f2(c.x - (CX + c.sx) / c.z)} ${f2(c.y - (CY + c.sy) / c.z)}) scale(${(1 / c.z).toFixed(4)})`);
      const cs = g.copos2 || (g.copos2 = [...g.root.querySelectorAll(".copo2")]);
      cs.forEach((e, k) => {
        const r = 3 + ((k * 7) % 8), v = 90 + r * 26;
        const mod = (a, m) => ((a % m) + m) % m;
        e.setAttribute("cx", f2(mod(k * 197.3 + Math.sin(t * 1.1 + k) * 26 - c.x * c.z * (0.25 + r * 0.05), 1140) - 30));
        e.setAttribute("cy", f2(mod(k * 311.7 + t * v - c.y * c.z * (0.25 + r * 0.05), 1980) - 30));
      });
    },
    manto({ o, g, vis }) { setOp(g.root, vis); },
    salon({ o, g, t }) { setOp(g.root, t >= o.t0 && t < o.t1 ? 1 : 0); },
    mesa({ o, g, t }) { setOp(g.root, t >= o.t0 && t < o.t1 ? 1 : 0); },
    meta({ o, g, t }) { setOp(g.root, t >= o.t0 && t < o.t1 ? 1 : 0); },
    // cada táper cae desde arriba y la torre se tambalea más cuanto más alta
    torre({ o, g, t, H }) {
      const on = t >= o.t0 && t < o.t1;
      setOp(g.root, on ? 1 : 0);
      if (!on) return;
      const h = H[o.quien], a = h.manoL, b = h.manoR;
      const mx = o.mano ? h["mano" + o.mano].x : (a.x + b.x) / 2, my = (o.mano ? h["mano" + o.mano].y : Math.max(a.y, b.y)) + (o.dy ?? (o.mano ? -14 : 16));
      const dt = o.dt ?? 0.09;
      const lleva = clamp((t - o.t0) / (dt * o.n));
      for (let k = 0; k < o.n; k++) {
        const e = document.getElementById(`o${o.i}-t${k}`), tk0 = o.t0 + k * dt;
        const u = clamp((t - tk0) / 0.16);
        setOp(e, t >= tk0 ? 1 : 0);
        const vaiven = Math.sin(t * 3.4) * 0.55 * k * lleva + Math.sin(t * 5.1 + 1) * 0.3 * k * lleva;
        e.setAttribute("transform", `translate(${f2(mx + vaiven * k * 0.55 + ((k * 7) % 5) * 3 - 6)} ${f2(my - k * 58 - 420 * (1 - EZ.i(u)))}) rotate(${f2(vaiven * 0.5)})`);
      }
    },
    jamonera({ o, g, t, H }) {
      const on = t >= o.t0 && t < o.t1;
      setOp(g.root, on ? 1 : 0);
      if (!on) return;
      const h = H[o.quien], a = h.manoL, b = h.manoR;
      g.root.setAttribute("transform", `translate(${f2((a.x + b.x) / 2)} ${f2((a.y + b.y) / 2)}) rotate(${f2((Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI)})`);
      const tj = tkx(o.jamones ?? o.t0);
      for (const k of [0, 1]) {
        const e = document.getElementById(`o${o.i}-j${k}`), p = pop(t, tj, 0.3);
        setOp(e, p.o);
        e.setAttribute("transform", `rotate(${f2(Math.sin(t * 7 + k * 0.6) * 9)}) scale(${f2(p.s * 0.86)})`);
      }
    },
  };
