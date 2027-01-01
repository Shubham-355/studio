/* worlds7: painted arcade (stone arches, checker floor, light pools) and the founders' floating thoughts */
(function () {
  const P = window.Painter; if (!P || P.arcade7) return;
  const hex = P.hex, rgba = P.rgba, lerp = (a, b, t) => a + (b - a) * t;
  const lg = (ctx, st, x0, y0, x1, y1) => P.linear(ctx, st, x0, y0, x1, y1);
  const pc = c => c[0] === '#' ? hex(c) : c.match(/[\d.]+/g).slice(0, 3).map(Number);
  const mixL = (c, k) => { const a = pc(c); return rgba(k > 0 ? a.map(x => x + (255 - x) * k) : a.map(x => x * (1 + k)), 1); };
  const path = (ctx, pts) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); };
  const smooth = (ctx, pts) => { ctx.beginPath(); const n = pts.length; ctx.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2); for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } ctx.closePath(); };
  const fine = (ctx, W, H, r, o) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); P.overpaint(ctx, W, H, Object.assign({ len: [5, 14], wid: [1.5, 3.5], a: [.14, .3], ang: () => 0, area: 70, jit: 10, angJ: .5 }, o), r); ctx.restore(); };
  const softLine = (ctx, pts, wd, col) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.filter = `blur(${(wd * .45).toFixed(1)}px)`; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore(); };

  /* ---------- arcade plate ---------- */
  P.arcade7 = (cv, o) => {
    const CW = cv.offsetWidth, CH = cv.offsetHeight, W = CW / 1.16, H = CH / 1.16, k = Math.min(1.5, devicePixelRatio || 1);
    cv.width = Math.round(CW * k); cv.height = Math.round(CH * k); const ctx = cv.getContext('2d', { willReadFrequently: true }), r = P.rng(707);
    const T = [k, 0, 0, k, .08 * W * k, .08 * H * k]; ctx.setTransform(...T);
    const hy = H * o.hy, F = H * o.F, cx = W / 2, XW = o.xw, TH = .5, WH = 2.5, SPR = 1.45, BAY = 2.1, PIL = .55;
    const pj = (X, Y, z) => [cx + X * F / z, hy + (1 - Y) * F / z];
    const L = -.1 * W, R = 1.1 * W, Tp = -.1 * H, B = 1.1 * H;
    // sky
    ctx.fillStyle = lg(ctx, [[0, '#9C5446'], [.3, '#C9744E'], [.7, '#E39A62'], [1, '#F1C188']], 0, Tp, 0, hy); ctx.fillRect(L, Tp, R - L, hy - Tp + 2);
    const sg = ctx.createRadialGradient(W * .12, hy - H * .06, 0, W * .12, hy - H * .06, W * .5); sg.addColorStop(0, 'rgba(255,236,196,.9)'); sg.addColorStop(.12, 'rgba(255,214,160,.45)'); sg.addColorStop(1, 'rgba(255,214,160,0)'); ctx.fillStyle = sg; ctx.fillRect(L, Tp, R - L, hy - Tp);
    ctx.save(); ctx.scale(1, .5); P.clouds(ctx, [{ x: W * .2, y: H * .2, s: W * .08 }, { x: W * .3, y: H * .26, s: W * .05 }, { x: W * .62, y: H * .12, s: W * .06 }, { x: W * .86, y: H * .32, s: W * .07 }, { x: W * .45, y: H * .42, s: W * .04 }], { light: '#F8DDB4', mid: '#EDB888', shadow: '#B26A58', base: '#A45E52' }, r); ctx.restore();
    // distant dunes
    for (let j = 0; j < 4; j++) { const y0 = hy - H * (.035 - j * .01), A = H * (.025 - j * .004); ctx.fillStyle = ['#D69A6E', '#DCA472', '#E2AE78', '#E6B67E'][j]; ctx.beginPath(); ctx.moveTo(L, hy + 2); for (let x = L; x <= R; x += 8) ctx.lineTo(x, y0 - A * (.5 + .5 * Math.sin(x * .004 * (j + 1) + j * 1.7)) * (.6 + .4 * Math.sin(x * .0011 + j))); ctx.lineTo(R, hy + 2); ctx.closePath(); ctx.fill(); }
    // floor: stone checker, 1 unit tiles
    const Z0 = .35, Z1 = 90;
    ctx.fillStyle = lg(ctx, [[0, '#E2B47C'], [1, '#CC925C']], 0, hy, 0, B); ctx.fillRect(L, hy, R - L, B - hy);
    const zs = []; for (let z = 1; z < Z1; z++) zs.push(z);
    for (let i = 0; i < zs.length - 1 + 1; i++) {
      const za = Math.max(Z0, i === 0 ? Z0 : zs[i - 1]), zb = zs[i]; if (za >= zb) continue;
      for (let X = -Math.ceil(XW); X < Math.ceil(XW); X++) {
        const xa = Math.max(-XW, X), xb = Math.min(XW, X + 1); if (xb <= xa) continue;
        const dark = ((X + zb) & 1) === 0, fade = Math.min(1, zb / 40);
        const base = dark ? hex('#A4523A') : hex('#ECD7B2'), haze = hex('#E9B47C'), c = base.map((v, q) => lerp(v, haze[q], fade * .8));
        const p = [pj(xa, 0, za), pj(xb, 0, za), pj(xb, 0, zb), pj(xa, 0, zb)];
        path(ctx, p); ctx.fillStyle = rgba(c, 1); ctx.fill();
        if (zb < 14) { const g = 1 / zb; ctx.strokeStyle = `rgba(90,52,36,${(.35 * Math.min(1, g * 3)).toFixed(2)})`; ctx.lineWidth = Math.max(.6, 2.4 * g); ctx.stroke();
          const tr = P.rng(X * 97 + zb * 13);
          if (zb < 8) for (let q = 0; q < 3; q++) { const u = tr(), w2 = tr(), a = pj(lerp(xa, xb, u), 0, lerp(za, zb, w2)); ctx.fillStyle = dark ? 'rgba(70,30,24,.25)' : 'rgba(120,90,60,.18)'; ctx.beginPath(); ctx.ellipse(a[0], a[1], 9 * g * (1 + tr()), 3 * g, 0, 0, 7); ctx.fill(); }
          const a0 = pj(xa, 0, za), a1 = pj(xb, 0, za); ctx.strokeStyle = `rgba(255,240,214,${(.25 * Math.min(1, g * 3)).toFixed(2)})`; ctx.lineWidth = Math.max(.5, 1.2 * g); ctx.beginPath(); ctx.moveTo(a0[0], a0[1] - 1.5 * g); ctx.lineTo(a1[0], a1[1] - 1.5 * g); ctx.stroke(); }
      }
    }
    // drifted sand along the walls
    for (const s of [-1, 1]) { ctx.fillStyle = 'rgba(226,176,118,.75)'; ctx.beginPath(); const pts = []; for (let z = Z0; z < 60; z *= 1.08) pts.push(pj(s * (XW - .28 - .1 * Math.sin(z * 1.3)), 0, z)); const out = []; for (let z = Z0; z < 60; z *= 1.08) out.push(pj(s * XW, 0, z)); [...pts, ...out.reverse()].forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.filter = 'blur(3px)'; ctx.fill(); ctx.filter = 'none'; }
    // light: sun low on the left, through the left arches -> floor is in the wall's shadow except arch-shaped pools
    const sun = [1, -.62, -.34], sh = document.createElement('canvas'); sh.width = cv.width; sh.height = cv.height; const sx = sh.getContext('2d'); sx.setTransform(...T);
    const hit = (Y, z) => { const t = Y / -sun[1]; return [-XW + sun[0] * t, z + sun[2] * t]; };
    sx.fillStyle = '#000'; const shPts = []; for (let z = Z0; z < 80; z *= 1.05) shPts.push(pj(-XW, 0, z)); const tops = []; for (let z = Z0; z < 80; z *= 1.05) { const h2 = hit(WH, z); tops.push(pj(Math.min(XW, h2[0]), 0, Math.max(Z0, h2[1]))); }
    sx.beginPath(); [...shPts, ...tops.reverse()].forEach((p, i) => i ? sx.lineTo(p[0], p[1]) : sx.moveTo(p[0], p[1])); sx.closePath(); sx.fill();
    sx.globalCompositeOperation = 'destination-out'; sx.filter = 'blur(2px)';
    const arch = (z0, n = 14) => { const a = z0 + PIL, b = z0 + BAY, m = (a + b) / 2, rr = (b - a) / 2, pts = [[a, 0]]; for (let i = 0; i <= n; i++) { const th = Math.PI - i / n * Math.PI; pts.push([m + Math.cos(th) * rr, SPR + Math.sin(th) * rr * 1.05]); } pts.push([b, 0]); return pts; };
    for (let z0 = -2; z0 < 60; z0 += BAY) { const pts = arch(z0).map(([z, Y]) => { const q = hit(Math.max(.001, Y), z); return pj(Math.min(XW, q[0]), 0, Math.max(Z0, q[1])); }); sx.beginPath(); pts.forEach((p, i) => i ? sx.lineTo(p[0], p[1]) : sx.moveTo(p[0], p[1])); sx.closePath(); sx.fill(); }
    sx.globalCompositeOperation = 'source-over'; sx.filter = 'none';
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .5; ctx.globalCompositeOperation = 'multiply';
    const tint = document.createElement('canvas'); tint.width = sh.width; tint.height = sh.height; const tx = tint.getContext('2d'); tx.drawImage(sh, 0, 0); tx.globalCompositeOperation = 'source-in'; tx.fillStyle = '#5A3446'; tx.fillRect(0, 0, tint.width, tint.height);
    ctx.drawImage(tint, 0, 0); ctx.restore();
    // walls: back to front, both sides
    const bays = []; for (let z0 = 58; z0 >= -2.2; z0 -= BAY) bays.push(z0);
    const stone = (s, face, z) => { const fade = Math.min(1, z / 45), base = hex(s < 0 ? (face ? '#7A3E36' : '#C97C4E') : (face ? '#E7A26A' : '#B5603E')), hz = hex('#E3A472'); return rgba(base.map((v, q) => lerp(v, hz[q], fade * .75)), 1); };
    for (const s of [-1, 1]) {
      const Xi = s * XW, Xo = s * (XW + TH);
      // outer silhouette top band (cornice) runs the whole length
      for (const z0 of bays) {
        const zA = Math.max(Z0, z0), zB = z0 + BAY; if (zB <= Z0) continue;
        const ap = arch(z0, 18).map(([z, Y]) => [Math.max(Z0, z), Y]);
        // inner face with opening
        ctx.beginPath(); const q = [pj(Xi, 0, zA), pj(Xi, WH, zA), pj(Xi, WH, zB), pj(Xi, 0, zB)]; q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
        const opIn = ap.map(([z, Y]) => pj(Xi, Y, z)); opIn.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
        const mid = (zA + zB) / 2, ga = pj(Xi, WH, mid), gb = pj(Xi, 0, mid);
        ctx.fillStyle = lg(ctx, [[0, stone(s, 1, mid)], [1, mixL(stone(s, 1, mid), s < 0 ? -.18 : -.08)]], ga[0], ga[1], gb[0], gb[1]); ctx.fill('evenodd');
        // reveal (wall thickness) seen through the opening: far jamb + soffit
        const opOut = ap.map(([z, Y]) => pj(Xo, Y, z));
        ctx.save(); path(ctx, opIn); ctx.clip();
        ctx.beginPath(); opIn.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let i = opOut.length - 1; i >= 0; i--) ctx.lineTo(opOut[i][0], opOut[i][1]); ctx.closePath();
        ctx.fillStyle = s < 0 ? stone(s, 0, mid) : mixL(stone(s, 0, mid), -.25); ctx.fill();
        // soffit shading
        const so = pj(Xi, WH * .95, mid); ctx.fillStyle = s < 0 ? 'rgba(255,214,160,.18)' : 'rgba(60,24,30,.22)'; ctx.beginPath(); ctx.ellipse(so[0], so[1], Math.abs(opIn[opIn.length - 1][0] - opIn[0][0]) * .6, Math.abs(opIn[0][1] - opIn[(opIn.length / 2) | 0][1]) * .25, 0, 0, 7); ctx.fill();
        ctx.restore();
        // lit edge on the arch (inner face, facing the sun on the right wall; rim on the left)
        ctx.save(); ctx.strokeStyle = s < 0 ? 'rgba(255,214,160,.55)' : 'rgba(255,236,200,.6)'; ctx.lineWidth = Math.max(.8, 5 / mid); ctx.beginPath(); opIn.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore();
        // light pools on the right wall's inner face from the left openings (sun through arches)
        if (s > 0 && mid < 50) { ctx.save(); path(ctx, q); ctx.clip(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(150,80,90,.28)'; ctx.fillRect(L, Tp, R - L, B - Tp); ctx.restore(); }
        // stone courses + chips near camera
        if (mid < 16) { const g = 1 / mid; ctx.save(); ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); opIn.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip('evenodd');
          ctx.strokeStyle = `rgba(70,30,26,${(.3 * Math.min(1, g * 4)).toFixed(2)})`; ctx.lineWidth = Math.max(.6, 2 * g);
          for (let Y = .32; Y < WH; Y += .32) { const a = pj(Xi, Y, zA), b = pj(Xi, Y, zB); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); const off = ((Y / .32) | 0) % 2 ? .35 : .9; for (let z = zA + off; z < zB; z += 1.1) { const c0 = pj(Xi, Y, z), c1 = pj(Xi, Y - .32, z); ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(c1[0], c1[1]); ctx.stroke(); } }
          const cr = P.rng(Math.round(z0 * 31) + (s > 0 ? 9 : 0)); for (let c = 0; c < 10; c++) { const p = pj(Xi, cr() * WH, lerp(zA, zB, cr())); ctx.fillStyle = cr() < .5 ? 'rgba(60,24,20,.22)' : 'rgba(255,226,186,.18)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], (6 + cr() * 10) * g * 3, (2 + cr() * 4) * g * 3, cr(), 0, 7); ctx.fill(); }
          ctx.restore(); }
      }
      // cornice
      ctx.beginPath(); for (let z = Z0; z < 62; z *= 1.06) { const p = pj(Xi, WH + .12, z); z === Z0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); } for (let z = 62; z > Z0; z /= 1.06) { const p = pj(Xi, WH, z); ctx.lineTo(p[0], p[1]); } ctx.closePath(); ctx.fillStyle = s < 0 ? '#B0644A' : '#F2BC86'; ctx.fill();
      ctx.beginPath(); for (let z = Z0; z < 62; z *= 1.06) { const p = pj(Xi, WH + .12, z); z === Z0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); } for (let z = 62; z > Z0; z /= 1.06) { const p = pj(Xo, WH + .12, z); ctx.lineTo(p[0], p[1]); } ctx.closePath(); ctx.fillStyle = s < 0 ? '#E7A672' : '#C27A54'; ctx.fill();
    }
    // atmosphere toward the vanishing point
    const vg = ctx.createRadialGradient(cx, hy, 0, cx, hy, W * .22); vg.addColorStop(0, 'rgba(244,196,140,.55)'); vg.addColorStop(1, 'rgba(244,196,140,0)'); ctx.fillStyle = vg; ctx.fillRect(L, Tp, R - L, B - Tp);
    const fl = (x, y) => Math.sin(x * .004 + y * .002) * .4 + Math.sin(y * .009 - x * .0015) * .25;
    fine(ctx, cv.width, cv.height, r, { area: 260 * k * k, len: [8 * k, 22 * k], wid: [3 * k, 7 * k], a: [.16, .3], ang: fl, jit: 6, angJ: .3 });
    fine(ctx, cv.width, cv.height, r, { area: 110 * k * k, len: [5 * k, 15 * k], wid: [1.6 * k, 3.6 * k], a: [.16, .32], ang: (x, y) => fl(x, y) * 2, jit: 12 });
  };

  /* the founders and their heads are painted in figures7.js */
  P.thought7 = (cv, kind) => {
    /* at the screen's density (3x per device pixel, up to 6x) so they stay sharp when a founder is close */
    const K = Math.min(6, 3 * Math.min(2, Math.max(1, devicePixelRatio || 1))), os = P.setup; cv.width = 56 * K; cv.height = 56 * K; const ctx = cv.getContext('2d'); ctx.setTransform(K, 0, 0, K, 0, 0);
    ctx.save(); ctx.fillStyle = 'rgba(60,30,30,.25)'; ctx.filter = `blur(${(2 * K / 3).toFixed(2)}px)`; ctx.beginPath(); ctx.ellipse(30, 50, 16, 3, 0, 0, 7); ctx.fill(); ctx.restore();
    P.setup = () => ({ ctx, w: 56, h: 56 }); try { P.thought(cv, kind); } finally { P.setup = os; }
    ctx.globalCompositeOperation = 'source-atop'; const g = ctx.createLinearGradient(8, 6, 48, 50); g.addColorStop(0, 'rgba(255,240,214,.35)'); g.addColorStop(.5, 'rgba(255,240,214,0)'); g.addColorStop(1, 'rgba(40,20,20,.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 56, 56); ctx.globalCompositeOperation = 'source-over';
  };
})();

export {};
