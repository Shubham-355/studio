/* v14 blink: the upper lid is a fold of skin whose edge slides down the eyeball, lashes riding on it. Drawn live on the main thread. Load after eye6.js / eye12.js
   The lid's skin is the face plate itself: the band between the crease and the lid margin is stretched down over the eye, so the closed lid is the
   same skin as the face around it. The lashes are single tapered hairs rooted on the margin; each turns with the lid in 3D, so it foreshortens as it
   points at the viewer and hangs down once the eye is shut. */
(function init() {
  const P = window.Painter; if (!P || !P._e6 || !P.eyeGeom) { setTimeout(init, 20); return; } if (P.blink14) return; P.blink14 = true;
  const { skinAt, texture, field, bz, soft, blob, lowB, rng, mix, lerp, cl } = P._e6, TAU = Math.PI * 2, rgba = P.rgba;
  const sm = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const bzP = (p, dy = 0) => { const q = new Path2D(); q.moveTo(p[0][0], p[0][1] + dy); q.bezierCurveTo(p[1][0], p[1][1] + dy, p[2][0], p[2][1] + dy, p[3][0], p[3][1] + dy); return q; };
  const dbz = (p, t) => { const u = 1 - t; return [0, 1].map(k => 3 * u * u * (p[1][k] - p[0][k]) + 6 * u * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k])); };
  /* y of a bezier (monotone in x) at each column x, sampled once per call */
  const yAt = (p, xs) => { const n = 64, sx = [], sy = []; for (let i = 0; i <= n; i++) { const b = bz(p, i / n); sx.push(b[0]); sy.push(b[1]); }
    let j = 0; return xs.map(x => { while (j < n - 1 && sx[j + 1] < x) j++; const f = cl((x - sx[j]) / ((sx[j + 1] - sx[j]) || 1), 0, 1); return lerp(sy[j], sy[j + 1], f); }); };
  const crease = E => [[E.cx - E.ew * .5, E.cy - E.eh * .3], [E.cx - E.ew * .24, E.cy - E.eh * 1.72], [E.cx + E.ew * .3, E.cy - E.eh * 1.68], [E.cx + E.ew * .6, E.cy - E.eh * .42]];

  /* the lid edge: the closed edge bows down like the lower lid; the nasal half leads a little on the way down */
  const closedEdge = E => [E.up[0], [E.cx - E.ew * .2, E.cy + E.eh * .88], [E.cx + E.ew * .26, E.cy + E.eh * .84], E.up[3]];
  P.lidEdge14 = (E, c) => { const C = closedEdge(E), k = [c, c + .07 * Math.sin(Math.PI * cl(c, 0, 1)), c - .03 * Math.sin(Math.PI * cl(c, 0, 1)), c];
    return E.up.map((p, i) => [lerp(p[0], C[i][0], k[i]), lerp(p[1], C[i][1], k[i])]); };

  /* fallback lid skin (only if the face plate cannot be read): its own colour field and strokes */
  P.lidTex14 = (w, h) => {
    const E = P.eyeGeom(w, h), q = E.eh / 100, cv = document.createElement('canvas'), K = Math.min(2, 2400 / w);
    cv.width = Math.round(w * K); cv.height = Math.round(h * K); const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.setTransform(K, 0, 0, K, 0, 0);
    const r = rng(41), around = (x, y) => Math.atan2((y - E.cy) * 2.4, x - E.cx) + Math.PI / 2;
    field(ctx, w, h, (x, y) => { const u = (x - E.cx) / E.ew, v = (y - E.cy) / E.eh; return mix(skinAt(u, v), [196, 132, 108], cl(1 - Math.abs(v) * 1.2, 0, 1) * .12); }, 3);
    texture(ctx, r, { K, n: 2600, len: [16 * q, 44 * q], wid: [5 * q, 12 * q], a: [.25, .5], jit: 12, ang: around, angJ: 1.1, tint: [[14, 2, -8], [-12, -4, 8], [0, 0, 0], [8, 6, 2]] });
    texture(ctx, r, { K, n: 4200, len: [8 * q, 24 * q], wid: [2.5 * q, 6 * q], a: [.3, .55], jit: 14, ang: around, angJ: 1.0 });
    return cv;
  };

  /* the face plate copied at the lid canvas's scale, once each time the plate is (re)painted; the lid is cut from it */
  P.lidPrep14 = (E, w, h, faceCv, d) => {
    if (!faceCv || !faceCv.width || faceCv.width < 4) return null;
    const cv = document.createElement('canvas'); cv.width = Math.round(w * d); cv.height = Math.round(h * d);
    const x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(faceCv, 0, 0, cv.width, cv.height);
    /* fine grain for the stretched lid: the face's smallest strokes and pores, laid out as they sit on the closed lid */
    const gr = document.createElement('canvas'); gr.width = cv.width; gr.height = cv.height; const g = gr.getContext('2d'), q = E.eh / 100, r = rng(43); g.setTransform(d, 0, 0, d, 0, 0); g.lineCap = 'round';
    g.save(); const fo = (x, y) => 1 - sm(.62, 1, Math.hypot((x - E.cx) / (E.ew * .52), (y - E.cy + E.eh * .05) / (E.eh * .95)));
    for (let i = 0; i < 3000; i++) { const x0 = E.cx + (r() - .5) * E.ew * 1.05, y0 = E.cy + (r() - .55) * E.eh * 1.9, a = .5 * (x0 - E.cx) / E.ew * ((y0 > E.cy + E.eh * .3) ? -1 : 1) + (r() - .5) * .5, l = (3 + r() * 6) * q, b = (r() - .5) * .5, f = fo(x0, y0); if (f <= 0) continue;
      const dk = r() < .6; g.strokeStyle = dk ? `rgba(112,64,50,${((.04 + r() * .06) * f).toFixed(3)})` : `rgba(252,224,200,${((.035 + r() * .05) * f).toFixed(3)})`; g.lineWidth = (.8 + r() * 1.1) * q;
      const dx = Math.cos(a) * l / 2, dy = Math.sin(a) * l / 2; g.beginPath(); g.moveTo(x0 - dx, y0 - dy); g.quadraticCurveTo(x0 - dy * b, y0 + dx * b, x0 + dx, y0 + dy); g.stroke(); }
    for (let i = 0; i < 900; i++) { g.fillStyle = r() < .72 ? `rgba(104,60,46,${(.05 + r() * .07).toFixed(3)})` : `rgba(252,226,204,${(.04 + r() * .06).toFixed(3)})`; const px = E.cx + (r() - .5) * E.ew, py = E.cy + (r() - .5) * E.eh * 1.8; g.globalAlpha = Math.max(0, fo(px, py)); g.beginPath(); g.arc(px, py, (.3 + r() * .5) * q, 0, TAU); g.fill(); }
    g.restore(); cv._grain = gr; return cv;
  };

  /* lash set: single tapered hairs rooted along the margin, denser and longer toward the outer third, in three loose rows.
     psi: sideways lean (toward the outer corner), ph: how far the root points up from straight at the viewer, cu: curl up along the hair */
  P.lashes14 = E => {
    const r = rng(77), q = E.eh / 100, out = [], N = 132, dens = t => .3 + 2.2 * Math.pow(t, 1.5), cdf = [0];
    for (let i = 1; i <= 200; i++) cdf.push(cdf[i - 1] + dens((i - .5) / 200));
    const inv = u => { const v = u * cdf[200]; let i = 1; while (i < 200 && cdf[i] < v) i++; return (i - 1 + (v - cdf[i - 1]) / (cdf[i] - cdf[i - 1])) / 200; };
    for (let k = 0; k < N; k++) {
      const t = lerp(.03, .975, inv((k + r()) / N)), row = r(), back = row < .3, env = .02 + .112 * sm(0, .74, t) - .028 * sm(.88, 1, t);
      const short = r() < .16, len = E.ew * env * (short ? .35 + r() * .3 : .72 + r() * .5) * 1.5;
      out.push({ t, o: (back ? 1.1 : row < .75 ? 0 : -.9) * q, psi: lerp(.06, .62, Math.pow(t, 1.2)) + (r() - .5) * (r() < .1 ? .7 : .26), ph: .18 + r() * .3, cu: (.85 + r() * .75) * (short ? .7 : 1),
        len, wd: (.8 + r() * .55) * q * (short ? .75 : 1), al: back ? .42 + r() * .25 : .78 + r() * .2, c: back ? [52, 36, 28] : r() < .5 ? [18, 12, 9] : [34, 22, 16],
        lo: r() * .14, hi: .84 + r() * .16, bend: .15 + r() * .25 });
    }
    out.sort((a, b) => (a.al - b.al)); // faint back-row hairs first
    return out;
  };
  /* one hair: centre line from the root, integrated in 3D (T along the margin, N away from the eye, Z at the viewer), then filled as a taper */
  const lash = (ctx, s, x0, y0, T, N, th, c, q) => {
    const M = 8, st = s.len / M * (1 - .22 * cl(c, 0, 1)), sp = Math.sin(s.psi), cp = Math.cos(s.psi), cu = s.cu + s.bend * Math.sin(Math.PI * cl(c, 0, 1)), pts = [[x0, y0]];
    let x = x0, y = y0;
    for (let j = 0; j < M; j++) { const f = Math.sin(s.ph + cu * Math.pow((j + .5) / M, 1.3) - th), dx = sp * T[0] + cp * f * N[0], dy = sp * T[1] + cp * f * N[1]; x += dx * st; y += dy * st; pts.push([x, y]); }
    const Lp = [], Rp = [];
    for (let j = 0; j <= M; j++) { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(M, j + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (s.wd * Math.pow(1 - j / M, .85) + .12 * q) * .5;
      Lp.push([pts[j][0] - dy / l * w, pts[j][1] + dx / l * w]); Rp.push([pts[j][0] + dy / l * w, pts[j][1] - dx / l * w]); }
    const g = ctx.createLinearGradient(x0, y0, x, y); const al = s.al * (1 - .3 * cl(c, 0, 1)); g.addColorStop(0, rgba(s.c, al)); g.addColorStop(.6, rgba(s.c, al * .85)); g.addColorStop(1, rgba([96, 70, 52], al * .35));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(Lp[0][0], Lp[0][1]); for (let j = 1; j <= M; j++) ctx.lineTo(Lp[j][0], Lp[j][1]);
    for (let j = M; j >= 0; j--) ctx.lineTo(Rp[j][0], Rp[j][1]); ctx.closePath(); ctx.fill();
  };

  /* c: 0 open .. 1 closed (a touch past 1 at contact); skin: the face copy from lidPrep14 (or the fallback texture); lift: lower-lid rise in px */
  P.lidDraw14 = (ctx, w, h, E, c, skin, lashes, lift, fallback) => {
    const q = E.eh / 100, L = E.up[0], R = E.up[3], ed = P.lidEdge14(E, c), eye = new Path2D(E.path), LB = lowB(E), k = sm(0, .25, c);
    ctx.clearRect(0, 0, w, h);
    const above = dy => { const p = new Path2D(); p.moveTo(L[0], L[1] + dy); p.bezierCurveTo(ed[1][0], ed[1][1] + dy, ed[2][0], ed[2][1] + dy, R[0], R[1] + dy); p.lineTo(w + 1, R[1] + dy); p.lineTo(w + 1, -1); p.lineTo(-1, -1); p.lineTo(-1, L[1] + dy); p.closePath(); return p; };
    const below = () => { const p = new Path2D(); p.moveTo(L[0], L[1]); p.bezierCurveTo(ed[1][0], ed[1][1], ed[2][0], ed[2][1], R[0], R[1]); p.lineTo(w + 1, R[1]); p.lineTo(w + 1, h + 1); p.lineTo(-1, h + 1); p.lineTo(-1, L[1]); p.closePath(); return p; };
    if (c > .002 && (skin || fallback)) {
      /* the lid's shadow on the eyeball just under its edge */
      ctx.save(); ctx.clip(eye); ctx.clip(below()); soft(ctx, bzP(ed, E.eh * .1), [[E.eh * .42, .1 * k], [E.eh * .2, .14 * k]], [62, 30, 26]); ctx.restore();
      ctx.save(); ctx.clip(above(.6 * q));
      if (skin) {
        /* column by column: the skin from just above the crease down to the margin is stretched to reach the moving edge; the crease itself
           eases down a little as the fold opens out. Two pieces per column: crease band (barely stretched) and the lid below it. */
        const sw = 2, n = Math.ceil((R[0] - L[0]) / sw), xs = [], d = skin.width / w; for (let i = 0; i <= n; i++) xs.push(L[0] + i * sw);
        const up = yAt(E.up, xs), eg = yAt(ed, xs), cr = yAt(crease(E), xs), m = E.eh * .22, dB = E.eh * .06;
        for (let i = 0; i < n; i++) {
          const x = xs[i], u = (x - L[0]) / (R[0] - L[0]), bump = Math.pow(Math.sin(Math.PI * cl(u, 0, 1)), .8), top = cr[i] - m, cB = cr[i] + dB, mid = cB + E.eh * .14 * bump * sm(0, 1, c);
          const sB = up[i] - 1.2 * q, dE = eg[i] - 1.2 * q + 2.4 * q * k; if (sB - cB < 1) continue;
          ctx.drawImage(skin, x * d, top * d, sw * d, (cB - top) * d, x, top, sw + .6, mid - top + .3);
          ctx.drawImage(skin, x * d, cB * d, sw * d, (sB - cB) * d, x, mid, sw + .6, Math.max(.5, dE - mid));
        }
        /* crisp grain over the stretched skin, carried with the margin, strongest once the lid is down */
        const gk = Math.pow(cl(c, 0, 1), 1.5); if (skin._grain && gk > .02) { const mE = bz(ed, .5)[1] - bz(P.lidEdge14(E, 1), .5)[1]; ctx.save(); ctx.globalAlpha = gk; ctx.drawImage(skin._grain, 0, mE, w, h); ctx.restore(); }
      } else { ctx.save(); ctx.clip(eye); ctx.drawImage(fallback, 0, 0, w, h); ctx.restore(); }
      /* the lid as a dome over the eyeball: lighter where it faces the light, darker toward the corners and as it rolls under at the margin */
      const mE = bz(ed, .5);
      blob(ctx, E.cx - E.ew * .04, (E.up[1][1] * .3 + mE[1] * .7), E.ew * .32, E.eh * .55, 0, [250, 216, 190], .1 * c);
      blob(ctx, L[0] + E.ew * .05, L[1], E.ew * .14, E.eh * .6, 0, [120, 72, 60], .1 * c);
      blob(ctx, R[0] - E.ew * .05, R[1], E.ew * .14, E.eh * .6, 0, [120, 72, 60], .1 * c);
      soft(ctx, bzP(ed, -E.eh * .09), [[E.eh * .3, .1 * k], [E.eh * .13, .12 * k]], [140, 84, 68]);
      /* the soft fold where the crease opens out */
      soft(ctx, bzP(crease(E).map((p, i) => i === 0 || i === 3 ? p : [p[0], p[1] + E.eh * .12 * c])), [[E.eh * .14, .05 * k]], [110, 62, 50]);
      /* the rounded lid margin catching the light just above the lash line */
      soft(ctx, bzP(ed, -4.2 * q), [[3.6 * q, .14 * sm(.15, .7, c)], [1.4 * q, .2 * sm(.15, .7, c)]], [248, 206, 184]);
      ctx.restore();
    }
    if (lift > .05 && skin) {
      const band = new Path2D(); band.moveTo(LB[0][0], LB[0][1] - lift); band.bezierCurveTo(LB[1][0], LB[1][1] - lift, LB[2][0], LB[2][1] - lift, LB[3][0], LB[3][1] - lift); band.lineTo(-1, LB[3][1]); band.lineTo(-1, h + 1); band.lineTo(w + 1, h + 1); band.lineTo(w + 1, LB[0][1]); band.closePath();
      ctx.save(); ctx.clip(eye); ctx.clip(band); ctx.drawImage(skin, 0, -lift, w, h); ctx.restore();
      ctx.save(); ctx.clip(eye); soft(ctx, bzP(LB, 1.4 * q - lift), [[1.5 * q, .42]], [255, 242, 236]); ctx.restore();
    }
    /* the lash line, and the wet rim under it while the eye is open */
    soft(ctx, bzP(ed, -1.5 * q), [[10 * q, .14 * (1 - .4 * k)], [5 * q, .32], [2.4 * q, .7]], [54, 32, 26]);
    if (c < .9) soft(ctx, bzP(ed, 3 * q), [[1.4 * q, .14 * (1 - c)]], [250, 218, 204]);
    /* lashes ride the margin and turn with the lid; they cannot reach far past the corners */
    ctx.save(); const cp = new Path2D(); cp.rect(L[0] - E.ew * .015, -1, R[0] - L[0] + E.ew * .095, h + 2); ctx.clip(cp);
    for (const s of lashes) {
      const p = bz(ed, s.t), dv = dbz(ed, s.t), l = Math.hypot(dv[0], dv[1]) || 1, T = [dv[0] / l, dv[1] / l], N = [T[1], -T[0]], th = 1.38 * Math.pow(sm(s.lo, s.hi, c), 1.35);
      lash(ctx, s, p[0] + N[0] * (s.o - .5 * q), p[1] + N[1] * (s.o - .5 * q), T, N, th, c, q);
    }
    ctx.restore();
  };
})();

export {};
