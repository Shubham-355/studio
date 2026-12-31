/* v17: apple-scene sky: clean horizon band (no blobs), sun sits low on the horizon, narrow broken sun path. v16: eye (form, brow edge, soft crease, natural lashes, black pupil, limbal ring, one soft highlight) and the apple-scene sea (clean horizon). Load after eye12.js, blink14.js, worlds8.js, worlds9.js */
(function init() {
  const P = window.Painter; if (!P || !P._e6 || !P.eye12 || !P.apple9Sky || !P.sea8) { setTimeout(init, 20); return; } if (P.paint16) return; P.paint16 = true;
  const { skinAt, texture, hair, field, bz, bzPath, soft, hi, blob, lowB, rng, lerp, cl } = P._e6, rgba = P.rgba, TAU = Math.PI * 2;
  const n1 = (x, s) => .5 + .25 * Math.sin(x * 1.7 + s) + .15 * Math.sin(x * 4.3 + s * 2.1) + .1 * Math.sin(x * 9.1 + s * 3.7);
  const seg = (p, t0, t1, dy = 0) => { const q = new Path2D(); for (let i = 0; i <= 6; i++) { const pt = bz(p, lerp(t0, t1, i / 6)); i ? q.lineTo(pt[0], pt[1] + dy) : q.moveTo(pt[0], pt[1] + dy); } return q; };

  /* brow: only its lower edge shows at the top of the tear */
  const browE = (E, t) => E.cy - E.eh * (1.66 + .24 * Math.sin(Math.min(1, t * 1.2) * Math.PI * .9) - Math.max(0, t - .78) * .9);
  const browX = (E, t) => E.cx + E.ew * lerp(-.6, .86, t);
  const brow16 = (ctx, E, r, q) => {
    for (let i = 0; i <= 36; i++) { const t = i / 36; blob(ctx, browX(E, t), browE(E, t) + E.eh * .3, E.ew * .1, E.eh * .28, 0, [110, 60, 48], .065); }
    for (let i = 0; i <= 44; i++) { const t = i / 44; blob(ctx, browX(E, t), browE(E, t) - E.eh * .46, E.ew * .08, E.eh * .44, 0, [86, 54, 40], .13); blob(ctx, browX(E, t), browE(E, t) - E.eh * .1, E.ew * .05, E.eh * .13, 0, [98, 64, 46], .09); }
    for (let i = 0; i < 1500; i++) {
      const t = r(), d = Math.pow(r(), .55), inner = cl(1 - t / .18, 0, 1), x = browX(E, t) + (r() - .5) * 4 * q, y = browE(E, t) - d * E.eh * .95 + (r() - .5) * 2 * q;
      const a0 = lerp(lerp(-1.05, -.5, d), -1.45, inner) + (r() - .5) * .3, a1 = a0 + .22 + (r() - .5) * .2, c = r() < .6 ? [46, 30, 22] : r() < .7 ? [78, 52, 38] : [120, 88, 66];
      hair(ctx, x, y, a0, a1, E.eh * (.16 + r() * .22), (.9 + r() * 1.1) * q, c, (.45 + r() * .4) * (d < .12 ? .8 : 1), [110, 80, 60]);
    }
    for (let i = 0; i < 40; i++) { const t = .05 + r() * .9, x = browX(E, t), y = browE(E, t) + r() * E.eh * .08, a0 = lerp(-1.1, -.55, t) + (r() - .5) * .4; hair(ctx, x, y, a0, a0 + .25, E.eh * (.1 + r() * .12), (.7 + r() * .5) * q, [52, 34, 26], .5 + r() * .25, [120, 88, 66]); }
  };

  P.face6 = (cv, w, h, o) => {
    const E = P.eyeGeom(w, h), q = E.eh / 100, { ctx, K } = hi(cv, w, h, cl(2600 / w, 1.5, 3)), r = rng(11), L = E.up[0], R = E.up[3], LB = lowB(E), rx = w / 2.7, ry = h / 2.7;
    const uc = o && o.noUp ? (() => { const d = document.createElement('canvas'); d.width = d.height = 1; return d.getContext('2d'); })() : ctx;
    field(ctx, w, h, (x, y) => skinAt((x - E.cx) / E.ew, (y - E.cy) / E.eh), 3);
    /* form: warmer and lighter around the eye, darker and cooler toward the paper */
    blob(ctx, E.cx, E.cy - E.eh * .1, E.ew * .8, E.eh * 1.75, 0, [246, 206, 176], .2);
    ctx.save(); ctx.translate(w / 2, h / 2 + ry * .04); ctx.scale(rx, ry);
    const vg = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); vg.addColorStop(0, 'rgba(66,48,66,0)'); vg.addColorStop(.55, 'rgba(66,48,66,0)'); vg.addColorStop(.8, 'rgba(66,48,66,.15)'); vg.addColorStop(1, 'rgba(56,40,58,.38)');
    ctx.fillStyle = vg; ctx.fillRect(-2, -2, 4, 4); ctx.restore();
    const around = (x, y) => Math.atan2((y - E.cy) * 2.4, x - E.cx) + Math.PI / 2;
    texture(ctx, r, { K, n: 5000, len: [16 * q, 44 * q], wid: [5 * q, 12 * q], a: [.25, .5], jit: 12, ang: around, angJ: 1.1, tint: [[14, 2, -8], [-12, -4, 8], [0, 0, 0], [8, 6, 2], [-6, 2, 4]] });
    texture(ctx, r, { K, n: 8000, len: [8 * q, 24 * q], wid: [2.5 * q, 6 * q], a: [.3, .55], jit: 14, ang: around, angJ: 1.0, tint: [[12, 0, -6], [-12, -6, 6], [0, 0, 0]] });
    texture(ctx, r, { K, n: 9000, len: [3 * q, 9 * q], wid: [1 * q, 2.4 * q], a: [.2, .4], jit: 18, ang: around, angJ: .9 });
    for (let i = 0; i < 3200; i++) { const d = r() < .72; ctx.fillStyle = d ? `rgba(116,66,52,${(.05 + r() * .07).toFixed(3)})` : `rgba(252,226,204,${(.04 + r() * .06).toFixed(3)})`; ctx.beginPath(); ctx.arc(r() * w, r() * h, (.4 + r() * .7) * q, 0, TAU); ctx.fill(); }
    blob(ctx, E.cx - E.ew * .08, E.cy - E.eh * 1.02, E.ew * .2, E.eh * .13, 0, [255, 230, 208], .2, .1);
    blob(ctx, E.cx + E.ew * .1, E.cy + E.eh * 2.1, E.ew * .5, E.eh * .5, 0, [252, 222, 196], .18, .1);
    brow16(ctx, E, r, q);
    /* lid crease: soft, uneven, deeper toward the outer corner */
    const CR = [[E.cx - E.ew * .5, E.cy - E.eh * .3], [E.cx - E.ew * .24, E.cy - E.eh * 1.72], [E.cx + E.ew * .3, E.cy - E.eh * 1.68], [E.cx + E.ew * .6, E.cy - E.eh * .42]], NS = 40;
    ctx.lineCap = 'butt';
    for (let i = 0; i < NS; i++) { const t0 = i / NS, t1 = (i + 1) / NS, tm = (t0 + t1) / 2, f = (.35 + .95 * Math.pow(tm, 1.4)) * (.75 + .5 * n1(tm * 7, 2)) * Math.min(1, tm * 9, (1 - tm) * 14), dy = (n1(tm * 5, 7) - .5) * 4 * q;
      const p = seg(CR, t0, t1, dy); [[16 * q, .035], [8 * q, .06], [3.6 * q, .1], [1.4 * q, .17]].forEach(([lw, a]) => { ctx.strokeStyle = rgba([100, 54, 42], a * f); ctx.lineWidth = lw * (.8 + .3 * f); ctx.stroke(p); });
      const hp = seg(CR, t0, t1, dy + 4.5 * q); ctx.strokeStyle = rgba([246, 208, 180], .07 * f); ctx.lineWidth = 6 * q; ctx.stroke(hp); }
    for (let i = 0; i < 16; i++) { const t0 = .55 + i * .025, f = Math.sin((i + .5) / 16 * Math.PI); ctx.strokeStyle = rgba([110, 62, 50], .07 * f); ctx.lineWidth = 1.6 * q; ctx.stroke(seg(CR, t0, t0 + .025, -E.eh * (.1 + .03 * n1(t0 * 9, 3)))); }
    ctx.lineCap = 'round';
    /* two or three soft curved creases at the outer corner */
    const oc = [R[0] - E.ew * .04, R[1] + E.eh * .1];
    for (let k = 0; k < 3; k++) { const rad = E.ew * (.1 + .045 * k), p = new Path2D(); p.arc(oc[0], oc[1], rad, -.5 + k * .1, .38 + k * .12);
      soft(ctx, p, [[3.5 * q, .025], [1.3 * q, .04 - k * .008]], [120, 72, 58]); ctx.save(); ctx.translate(1.8 * q, 1 * q); soft(ctx, p, [[1.6 * q, .045]], [250, 216, 192]); ctx.restore(); }
    for (let i = 0; i < 3; i++) { const p = new Path2D(); for (let j = 0; j <= 24; j++) { const pt = bz(LB, lerp(.04 + i * .03, .62 - i * .08, j / 24)); j ? p.lineTo(pt[0], pt[1] + E.eh * (.34 + i * .17)) : p.moveTo(pt[0], pt[1] + E.eh * (.34 + i * .17)); } soft(ctx, p, [[2.4 * q, .035], [.9 * q, .07]], [126, 80, 70]); }
    for (let t = .04; t < .97; t += .045) { const p = bz(LB, t); blob(ctx, p[0], p[1] + E.eh * .3, E.ew * .09, E.eh * .22, 0, [108, 70, 70], .07); }
    soft(ctx, bzPath(LB, 3.2 * q), [[8 * q, .22], [4.5 * q, .3]], [222, 158, 144]);
    soft(ctx, bzPath(LB, 7.5 * q), [[2 * q, .3]], [108, 64, 54]);
    ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fill(new Path2D(E.path)); ctx.restore();
    ctx.save(); ctx.clip(new Path2D(E.path));
    blob(ctx, L[0] + E.ew * .095, L[1] + E.eh * .02, E.ew * .04, E.eh * .44, 0, [206, 146, 136], .34, .2);
    blob(ctx, L[0] + E.ew * .045, L[1] + E.eh * .03, E.ew * .07, E.eh * .34, 0, [204, 140, 128], .6, .15);
    blob(ctx, L[0] + E.ew * .045, L[1] + E.eh * .07, E.ew * .042, E.eh * .18, 0, [222, 154, 142], .55, .25);
    blob(ctx, L[0] + E.ew * .065, L[1] - E.eh * .03, E.ew * .008, E.eh * .025, 0, [255, 248, 242], .7, .3);
    ctx.restore();
    soft(ctx, bzPath(LB, 1.4 * q), [[1.5 * q, .42]], [255, 242, 236]);
    soft(ctx, bzPath(LB, -1.6 * q), [[1.8 * q, .2]], [255, 250, 246]);
    soft(uc, bzPath(E.up, -1.5 * q), [[10 * q, .14], [5 * q, .32], [2.4 * q, .7]], [54, 32, 26]);
    /* lower lashes: short, sparse, irregular */
    let t = .05; while (t < .9) { t += (.035 + r() * .07); if (t > .9) break; if (r() < .18) continue;
      const p = bz(LB, t), outer = 1 - t, a0 = lerp(2.1, .95, outer) + (r() - .5) * .35;
      hair(ctx, p[0] + (r() - .5) * 2 * q, p[1] + 5.5 * q, a0, a0 + (outer > .5 ? -.25 : .2) + (r() - .5) * .2, E.ew * (.008 + .028 * outer) * (.5 + r() * .9), (.8 + r() * .5) * q, [50, 32, 26], .55 + r() * .3, [98, 72, 58]); }
    /* warmth, colour variation and faint pores outside the opening */
    const r2 = rng(23); ctx.save(); const m = new Path2D(); m.rect(0, 0, w, h); m.addPath(new Path2D(E.path)); ctx.clip(m, 'evenodd');
    blob(ctx, E.cx - E.ew * .02, E.cy - E.eh * .62, E.ew * .62, E.eh * .62, 0, [212, 124, 100], .09);
    blob(ctx, E.cx + E.ew * .02, E.cy + E.eh * .78, E.ew * .56, E.eh * .42, 0, [204, 118, 98], .07);
    for (let i = 0; i < 60; i++) blob(ctx, r2() * w, r2() * h, E.ew * (.05 + r2() * .12), E.eh * (.1 + r2() * .3), r2() * 3, r2() < .5 ? [232, 176, 146] : [176, 112, 100], .04);
    for (let i = 0; i < 3400; i++) { ctx.fillStyle = `rgba(104,60,46,${(.04 + r2() * .07).toFixed(3)})`; ctx.beginPath(); ctx.arc(r2() * w, r2() * h, (.3 + r2() * .45) * q, 0, TAU); ctx.fill(); }
    ctx.restore();
    return E;
  };

  /* white of the eye: less pink overall */
  const sf0 = P.skinField6;
  P.skinField6 = (cv, W, H, E, ox, oy) => { sf0(cv, W, H, E, ox, oy); const ctx = cv.getContext('2d'); ctx.save(); ctx.translate(ox, oy); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fill(new Path2D(E.path)); ctx.restore(); };
  const eb0 = P.eyeball6;
  P.eyeball6 = (cv, w, h) => { const E = eb0(cv, w, h), ctx = cv.getContext('2d'); ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(128,128,128,.28)'; ctx.fillRect(0, 0, w, h); ctx.restore(); return E; };

  /* fixed shading on the eyeball: grey under the lid and at the corners, a hint of warmth at the inner corner */
  P.eyeShade6 = (cv, w, h) => {
    const E = P.eyeGeom(w, h), { ctx } = hi(cv, w, h, 2.5, false), q = E.eh / 100, L = E.up[0], R = E.up[3], LB = lowB(E);
    ctx.save(); ctx.translate(E.cx + E.ew * .03, E.cy + E.eh * .1); ctx.scale(E.ew * .5, E.eh * 1.02);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(110,106,114,0)'); g.addColorStop(.5, 'rgba(110,106,114,0)'); g.addColorStop(.78, 'rgba(106,100,110,.24)'); g.addColorStop(1, 'rgba(82,74,86,.55)');
    ctx.fillStyle = g; ctx.fillRect(-3, -3, 6, 6); ctx.restore();
    ctx.save(); ctx.clip(new Path2D(E.path));
    blob(ctx, L[0] + E.ew * .16, L[1] + E.eh * .04, E.ew * .14, E.eh * .6, 0, [124, 122, 134], .26);
    blob(ctx, R[0] - E.ew * .13, R[1] + E.eh * .1, E.ew * .13, E.eh * .56, 0, [120, 118, 132], .24);
    blob(ctx, L[0] + E.ew * .065, L[1] + E.eh * .04, E.ew * .06, E.eh * .3, 0, [214, 150, 138], .24);
    for (let k = 0; k < 16; k++) soft(ctx, bzPath(E.up, E.eh * (.02 + k * .028)), [[E.eh * .09, .075 * Math.pow(1 - k / 16, 1.3)]], [84, 86, 102]);
    for (let k = 0; k < 6; k++) soft(ctx, bzPath(LB, -E.eh * k * .02), [[E.eh * .05, .04 * (1 - k / 6)]], [110, 98, 104]);
    blob(ctx, E.cx, E.cy + E.eh * .1, E.ew * .36, E.eh * .7, 0, [240, 216, 194], .05);
    soft(ctx, bzPath(LB, -2.6 * q), [[3.2 * q, .12]], [222, 172, 162]);
    soft(ctx, bzPath(LB, -1.1 * q), [[1.3 * q, .6], [.6 * q, .8]], [255, 252, 248]);
    ctx.restore();
  };

  /* iris: a clear dark limbal ring at the outer edge */
  const ir0 = P.iris6;
  P.iris6 = (cv, ir, big) => {
    ir0(cv, ir, big); const ctx = cv.getContext('2d'), S = ir * 2.3, c = S / 2;
    ctx.save(); ctx.beginPath(); ctx.arc(c, c, ir * 1.04, 0, TAU); ctx.clip();
    const g = ctx.createRadialGradient(c, c, ir * .8, c, c, ir * 1.03); g.addColorStop(0, 'rgba(8,14,22,0)'); g.addColorStop(.55, 'rgba(8,14,22,.26)'); g.addColorStop(.85, 'rgba(6,10,16,.72)'); g.addColorStop(.95, 'rgba(6,10,16,.5)'); g.addColorStop(1, 'rgba(6,10,16,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S); ctx.restore();
  };

  /* cornea: one soft oval highlight upper-left over iris and pupil, a faint sky reflection curving across the top third */
  P.eyeGlint6 = (cv, w, h, ir) => {
    const E = P.eyeGeom(w, h), K = Math.min(cl(3000 / w, 2, 4), 4096 / w, 4096 / h);
    cv.width = Math.max(2, Math.round(w * K)); cv.height = Math.max(2, Math.round(h * K)); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const ctx = cv.getContext('2d'); ctx.setTransform(cv.width / w, 0, 0, cv.height / h, 0, 0); ctx.clearRect(0, 0, w, h);
    ctx.save(); ctx.clip(new Path2D(E.path));
    const arcY = x => E.cy - E.eh * .2 + Math.pow((x - E.cx) / (E.ew * .5), 2) * E.eh * .42, band = new Path2D();
    band.moveTo(E.cx - E.ew * .6, E.cy - E.eh * 1.3); band.lineTo(E.cx + E.ew * .6, E.cy - E.eh * 1.3);
    for (let i = 30; i >= 0; i--) { const x = E.cx + (i / 30 - .5) * 1.2 * E.ew; band.lineTo(x, arcY(x)); } band.closePath();
    ctx.clip(band);
    const sky = ctx.createLinearGradient(0, E.cy - E.eh * .9, 0, E.cy - E.eh * .12); sky.addColorStop(0, 'rgba(128,170,226,.42)'); sky.addColorStop(.6, 'rgba(140,180,230,.18)'); sky.addColorStop(1, 'rgba(140,180,230,0)');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'destination-out'; const hz = ctx.createLinearGradient(E.cx - E.ew * .5, 0, E.cx + E.ew * .5, 0);
    hz.addColorStop(0, 'rgba(0,0,0,.95)'); hz.addColorStop(.3, 'rgba(0,0,0,0)'); hz.addColorStop(.72, 'rgba(0,0,0,0)'); hz.addColorStop(1, 'rgba(0,0,0,.95)'); ctx.fillStyle = hz; ctx.fillRect(0, 0, w, h);
    ctx.restore();
    const hx = E.cx - ir * .34, hy = E.cy - ir * .36;
    ctx.save(); ctx.filter = `blur(${Math.max(.3, ir * .035).toFixed(2)}px)`;
    blob(ctx, hx, hy, ir * .34, ir * .28, -.5, [255, 255, 255], .2);
    blob(ctx, hx, hy, ir * .18, ir * .14, -.5, [255, 254, 250], .92, .5);
    ctx.restore();
  };

  /* apple scene sea at sunset. From the terrace the water is seen at a grazing angle, so it mirrors the warm sky near the horizon (a pale
     peach grey) and turns to the water's own deep blue a few degrees further down. Swells come in rows at equal steps in depth, so their
     spacing shrinks toward the horizon, and the low sun lays a soft glitter path, narrow at the horizon and wider toward the terrace. */
  const clp = (x, a, b) => Math.max(a, Math.min(b, x));
  /* sea colour by the angle below the horizon (dy / focal length, radians): sky reflection at grazing angles, the old far and near blues below */
  const SEA = [[0, [216, 178, 146]], [.003, [200, 170, 150]], [.008, [166, 154, 155]], [.016, [122, 134, 152]], [.03, [84, 117, 144]], [.05, [62, 104, 132]], [.1, [42, 83, 113]], [.3, [33, 73, 106]]];
  const seaAt = a => { for (let i = 1; i < SEA.length; i++) if (a <= SEA[i][0]) { const [a0, c0] = SEA[i - 1], [a1, c1] = SEA[i], t = (a - a0) / (a1 - a0); return c0.map((v, j) => v + (c1[j] - v) * t); } return SEA[SEA.length - 1][1]; };
  P.apple9Sky = (cv, G) => {
    const { W, H, Yh, Hp, sunX, n, F } = G, k = n ? .9 : .7, f = y => clp(y / Hp, 0, 1);
    const stops = [[0, '#3E78C4'], [f(Yh - H * .62), '#5A8BCB'], [f(Yh - H * .42), '#8FB0D6'], [f(Yh - H * .26), '#C9CBD2'], [f(Yh - H * .14), '#EBCDB2'], [f(Yh - H * .05), '#F4BF8C'], [f(Yh) - .0006, '#F6B474'], [f(Yh), '#33627F'], [1, '#24506C']];
    let strip = null, strip2 = null;
    return P.sky(cv, {
      seed: 81, w: W, h: Hp, k, stops, clouds: 0,
      after: (ctx, w, h, r) => {
        const s = w / W, yh = Yh * s, H2 = H * s, Fs = (F || H * 1.87) * s * (n ? .74 : 1), sx = sunX * s, D = h - yh; /* a phone sees only a sliver of sea: its blue comes in a little sooner */
        ctx.fillStyle = P.linear(ctx, [[0, 'rgba(250,214,170,0)'], [1, 'rgba(250,206,150,.5)']], 0, yh - H2 * .26, 0, yh); ctx.fillRect(0, yh - H2 * .26, w, H2 * .26);
        { const m = ctx.getTransform(), cvs = ctx.canvas, y1 = Math.round(yh * m.d + m.f), y0 = Math.max(0, Math.round((yh - 30 * s) * m.d + m.f)), hh = Math.max(1, y1 - y0), sc = document.createElement('canvas'); sc.width = cvs.width; sc.height = hh;
          const sx = sc.getContext('2d'); sx.drawImage(cvs, 0, y0, cvs.width, hh, 0, 0, cvs.width, hh); sx.globalCompositeOperation = 'destination-in'; const fg = sx.createLinearGradient(0, 0, 0, hh); fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(.3, 'rgba(0,0,0,1)'); fg.addColorStop(1, 'rgba(0,0,0,1)'); sx.fillStyle = fg; sx.fillRect(0, 0, cvs.width, hh); strip = { sc, y0 }; }
        ctx.save(); ctx.beginPath(); ctx.rect(0, yh, w, D); ctx.clip();
        { const g = ctx.createLinearGradient(0, yh, 0, h); SEA.forEach(([a, c]) => g.addColorStop(clp(a * Fs / D, 0, 1), P.rgba(c, 1))); ctx.fillStyle = g; ctx.fillRect(0, yh, w, D); }
        /* the sun's path: a soft warm column under the sun, narrow and bright at the horizon, wider and fainter toward the terrace */
        for (let y = Math.floor(yh); y < h; y++) { const dy = Math.max(0, y - yh), a = dy / Fs, hw = H2 * .014 + dy * .8, al = .4 * Math.exp(-a / .025) + .07;
          const g = ctx.createLinearGradient(sx - hw, 0, sx + hw, 0); g.addColorStop(0, 'rgba(255,212,160,0)'); g.addColorStop(.5, `rgba(255,214,164,${al.toFixed(3)})`); g.addColorStop(1, 'rgba(255,212,160,0)'); ctx.fillStyle = g; ctx.fillRect(sx - hw, y, hw * 2, 1); }
        /* swell rows at equal steps in depth: each a broken run of crests, lit by the sky above, over a dark trough */
        for (let j = 0; ; j++) { const dy = .7 * s * Math.pow(1.075, j); if (dy > D) break; const y = yh + dy, a = dy / Fs, t = clp(a / .045, 0, 1), sp = clp(dy * 1.7, 14 * s, 64 * s), wd = clp(dy * .04, .5 * s, 2.6 * s); /* near the terrace the chop stays short: crests no longer grow into long bars */
          const lc = seaAt(a * .5).map((v, i) => v + ([250, 226, 204][i] - v) * .4);
          for (let x = -r() * sp; x < w; x += sp * (.35 + r() * 1.3)) { const L = sp * (.12 + .85 * Math.pow(r(), 1.6)), jy = (r() - .5) * Math.min(dy * .16, 4 * s), tl = (r() - .5) * .04, wv = (r() - .5) * .12;
            P.stroke(ctx, x, y + jy + wd, tl, L * 1.1, wd * (1.1 + .6 * r()), [20, 46, 72], (.05 + .22 * t) * (.4 + r() * .6), wv);
            P.stroke(ctx, x + L * .08, y + jy, tl, L, wd * (.7 + .5 * r()), lc, (.06 + .2 * r()) * (1 - .35 * t), wv * 1.3); } }
        /* close water: short broken chop between the rows, darker and lighter, so the near sea is not a stack of bars */
        for (let i = 0; i < 1600; i++) { const dy = D * (.15 + .85 * Math.pow(r(), .7)), y = yh + dy, t = clp(dy / Fs / .045, 0, 1); if (t < .5) continue; const L = (4 + r() * 14) * s * (.6 + .4 * t), dk = r() < .55;
          P.stroke(ctx, r() * w, y, (r() - .5) * .25, L, (1 + r() * 1.6) * s, dk ? [22, 50, 78] : [120, 152, 176], (dk ? .14 : .12) + r() * .14, (r() - .5) * .3); }
        ctx.restore();
        /* keep the whole sea as painted: the brush finish smears it into a flat band, so it is laid back over the finished plate */
        { const m = ctx.getTransform(), cvs = ctx.canvas, y0 = Math.round(yh * m.d + m.f), hh = Math.max(1, cvs.height - y0), sc = document.createElement('canvas'); sc.width = cvs.width; sc.height = hh;
          sc.getContext('2d').drawImage(cvs, 0, y0, cvs.width, hh, 0, 0, cvs.width, hh); strip2 = { sc, y0 }; }
      },
      post: (ctx, w, h, r) => {
        const s = w / W, yh = Yh * s, H2 = H * s, Fs = (F || H * 1.87) * s, sx = sunX * s, sy = yh - H2 * .03, sr = H2 * .032, D = h - yh;
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (strip) ctx.drawImage(strip.sc, 0, strip.y0); if (strip2) ctx.drawImage(strip2.sc, 0, strip2.y0); ctx.restore();
        let g = ctx.createRadialGradient(sx, sy, 0, sx, sy, H2 * .42); g.addColorStop(0, 'rgba(255,230,180,.6)'); g.addColorStop(.35, 'rgba(255,214,160,.22)'); g.addColorStop(1, 'rgba(255,214,160,0)');
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, yh); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(0, 0, w, yh);
        g = ctx.createRadialGradient(sx, sy, sr * .1, sx, sy, sr * 1.18); g.addColorStop(0, '#FFF8EA'); g.addColorStop(.72, '#FFE7BE'); g.addColorStop(.86, 'rgba(255,220,160,.7)'); g.addColorStop(1, 'rgba(255,214,150,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, sr * 1.18, 0, 7); ctx.fill(); ctx.restore();
        /* glitter: short bright ticks crowding toward the horizon, spread wider as they come nearer */
        ctx.save(); ctx.beginPath(); ctx.rect(0, yh + .5 * s, w, D); ctx.clip();
        for (let i = 0; i < 420; i++) { const dy = .8 * s * Math.pow(D / (.8 * s), Math.pow(r(), 1.5)), y = yh + dy, a = dy / Fs, hw = H2 * .012 + dy * .75, x = sx + (r() - .5) * 2 * hw * Math.pow(r(), .8);
          P.stroke(ctx, x, y, (r() - .5) * .03, 1.2 * s + dy * .07 * (.5 + r()), Math.max(.5 * s, dy * .018), [255, 226 + r() * 26 | 0, 176 + r() * 50 | 0], (.3 + r() * .5) * (1 - .6 * clp(a / .04, 0, 1)), 0); }
        ctx.restore();
        /* a soft horizon: a thin warm haze where sea and sky meet instead of a drawn line */
        const hz = ctx.createLinearGradient(0, yh - 2.2 * s, 0, yh + 2.2 * s); hz.addColorStop(0, 'rgba(246,190,140,0)'); hz.addColorStop(.5, 'rgba(230,182,148,.5)'); hz.addColorStop(1, 'rgba(210,170,146,0)');
        ctx.fillStyle = hz; ctx.fillRect(0, yh - 2.2 * s, w, 4.4 * s);
      },
    });
  };
  /* live sea strip, the horizon 2 css px from its top. Swell rows roll in toward the terrace at equal steps in depth, so they crowd together
     and slow down near the horizon and spread and speed up as they come closer; sun glitter rides them and twinkles. F is the focal length in
     css px. A pure function of the idle clock: each row and glint is placed from its own index, nothing is carried between frames. */
  const h01 = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  P.sea8 = (ctx, w, h, sunX, now, K, F) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, h); ctx.lineCap = 'round';
    const y0 = 2 * K, hc = (h - y0) / K, Fc = F || 1700, N = 22, d0 = 1.1, q = Math.pow(hc / d0, 1 / N), ph = now * .2, ip = Math.floor(ph), fp = ph - ip, cx = w / 2;
    for (let j = 0; j <= N; j++) { const u = j + fp, dy = d0 * Math.pow(q, u), id = j - ip, fade = clp(u / 4, 0, 1) * clp((N + 1 - u) / 1.5, 0, 1); if (fade <= 0) continue;
      const a = dy / Fc, t = clp(a / .045, 0, 1), y = y0 + dy * K, sp = clp(dy * 1.9, 64, 96) * K, wd = clp(dy * .04, .55, 2.4) * K, off = (h01(id, 7) * 8 + now * .04) * sp;
      const p = new Path2D(), fl = wd < 1.2, m0 = Math.floor((-cx - off) / sp) - 1, m1 = Math.ceil((w - cx - off) / sp) + 1;
      for (let m = m0; m <= m1; m++) { const hm = h01(id, m); if (hm < .22) continue; const L = sp * (.22 + .4 * h01(m, id + .5)), x = cx + off + (m + hm * .5) * sp, yy = y + (h01(m + .3, id) - .5) * Math.min(dy * .1, 2.5) * K;
        p.moveTo(x, yy); if (fl) p.lineTo(x + L, yy); else p.quadraticCurveTo(x + L / 2, yy - wd * .6, x + L, yy + (hm - .6) * wd); }
      ctx.setTransform(1, 0, 0, 1, 0, wd * 1.05); ctx.lineWidth = wd * 1.4; ctx.strokeStyle = `rgba(18,44,70,${((.08 + .2 * t) * fade).toFixed(3)})`; ctx.stroke(p);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineWidth = wd; ctx.strokeStyle = `rgba(${250 - 78 * t | 0},${214 - 16 * t | 0},${178 + 36 * t | 0},${((.24 - .06 * t) * fade).toFixed(3)})`; ctx.stroke(p); }
    for (let i = 0; i < 48; i++) { const a1 = h01(i, 1), b1 = h01(i, 2), tw = Math.pow(Math.max(0, Math.sin(now * (1.3 + a1 * 1.7) + i * 2.3)), 3); if (tw < .05) continue;
      const u = (a1 * (N + 1) + ph) % (N + 1), fade = clp(u / 3, 0, 1) * clp((N + 1 - u) / 1.5, 0, 1); if (fade <= 0) continue;
      const dy = d0 * Math.pow(q, u), t = clp(dy / Fc / .045, 0, 1), y = y0 + dy * K, x = sunX + (b1 - .5) * 2 * (5 + dy * .75) * K * Math.abs(b1 - .5) * 2, L = (1.5 + dy * .09) * K;
      ctx.strokeStyle = `rgba(255,${238 + (b1 * 17 | 0)},${200 + (a1 * 50 | 0)},${(tw * fade * (.9 - .45 * t)).toFixed(3)})`; ctx.lineWidth = (.6 + dy * .022) * K; ctx.beginPath(); ctx.moveTo(x - L, y); ctx.lineTo(x + L, y); ctx.stroke(); }
  };
})();

/* upper lashes for the live lid (main thread only): varied length, curve and spacing, denser and longer toward the outer corner, some crossing */
(function init2() {
  const P = window.Painter; if (!P || !P._e6 || !P.blink14) { if (typeof document !== 'undefined' && document.body !== undefined && !self.importScripts) setTimeout(init2, 20); return; } if (P.lash16) return; P.lash16 = true;
  const { rng, lerp, cl } = P._e6;
  P.lashes14 = E => {
    const r = rng(77), q = E.eh / 100, out = [], col = () => r() < .5 ? [24, 15, 11] : [40, 26, 20], up = -Math.PI / 2;
    let t = .03;
    while (true) { t += (.01 + r() * .03) / lerp(1, 2.8, Math.pow(t, 1.3)); if (t > .97) break;
      const ba = lerp(-2.05, -.25, t) + (r() - .5) * .3, cA = ba + (up - ba) * (.5 + r() * .5) - (t > .6 ? .25 * r() : 0) + (r() - .5) * .12, ln = E.ew * (.028 + .13 * Math.pow(t, 1.25)) * (.6 + r() * .75);
      out.push({ t: cl(t, 0, 1), a0: ba, a1: cA, len: ln, wd: (1.3 + r() * 1.1) * q * (.8 + .4 * t), al: .7 + r() * .28, c: col() });
      if (r() < .25 + .45 * t) { const b2 = ba + (r() - .5) * .55; out.push({ t: cl(t + (r() - .5) * .012, 0, 1), a0: b2, a1: b2 + (up - b2) * (.35 + r() * .6) + (r() - .5) * .3, len: ln * (.65 + r() * .45), wd: (1 + r() * .8) * q, al: .6 + r() * .3, c: col() }); }
    }
    for (let i = 0; i < 14; i++) { const tt = .05 + r() * .9, ba = lerp(-2.0, -.2, tt) + (r() - .5) * .4; out.push({ t: tt, a0: ba, a1: ba + (up - ba) * (.3 + r() * .5), len: E.ew * (.015 + .04 * tt) * (.6 + r() * .7), wd: .9 * q, al: .5 + r() * .3, c: col() }); }
    return out;
  };
})();

/* v17 room: same painting, but brushwork stays inside each plane (no dark floor strokes climbing the wall) */
(function initRoom() {
  const P = self.Painter || (typeof window !== 'undefined' && window.Painter); if (!P || !P.room || !P.overpaint || !P.setup) { setTimeout(initRoom, 20); return; } if (P.room17) return; P.room17 = true;
  const lerp = (a, b, t) => a + (b - a) * t, sz = cv => ({ w: cv.offsetWidth || 2, h: cv.offsetHeight || 2 });
  const blob = (ctx, x, y, rx, ry, c, blur) => { ctx.save(); if (blur) ctx.filter = `blur(${blur}px)`; ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.restore(); };
  const inside = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  /* the room's wood floor, in metres: x across the room, z the depth from the hand-off camera. Boards 15 cm wide run away from the door, each row
     cut into staggered lengths; fw is the floor's size of one pixel (x, z), so the 3 mm gaps and the grain fade where a pixel is wider than they are;
     rb = the side walls' x and the back wall's depth, for a little shade along the skirting. Kept line for line with planks() in scene3d.js */
  const fr = v => v - Math.floor(v), sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const h1 = n => { n = fr(n * .1031); n *= n + 33.33; n *= n + n; return fr(n); };
  const h2 = (x, y) => { let a = fr(x * .1031), b = fr(y * .1031), c = fr(x * .1031); const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33); a += d; b += d; c += d; return fr((a + b) * c); };
  const n2 = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const a = h2(i, j), b = h2(i + 1, j), c = h2(i, j + 1), d = h2(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  P.planks = (x, z, fw, rb, out) => {
    const u = x / .15, i = Math.floor(u), fu = u - i, L = 1.2 + 1.4 * h1(i + 3), v = (z + h1(i + 17) * L) / L, j = Math.floor(v), fv = v - j, hb = h2(i, j);
    let m = (h2(j + .5, i + .5) < .18 ? .86 : 1) * (1 + (1 - sst(.004, .012, fw[0])) * (.1 * n2(x * 40, z * 1.6 + i * 7) - .05)) * (.97 + .06 * fv);
    const ex = Math.min(fu, 1 - fu) * .15, ez = Math.min(fv, 1 - fv) * L, gx = (1 - sst(.0015, .0015 + Math.max(fw[0], .001), ex)) * Math.min(1, .004 / Math.max(fw[0], .004)), gz = (1 - sst(.0015, .0015 + Math.max(fw[1], .001), ez)) * Math.min(1, .004 / Math.max(fw[1], .004));
    m *= 1 - .5 * Math.max(gx, gz); m *= (.78 + .22 * sst(0, .6, Math.min(x - rb[0], rb[1] - x))) * (.85 + .15 * sst(0, .5, rb[2] - z));
    out[0] = (.306 + .125 * hb) * m; out[1] = (.204 + .09 * hb) * m; out[2] = (.141 + .063 * hb) * m; return out; };
  P.room = (cv, o) => {
    const k = .6, s = sz(cv); const { ctx, w, h } = P.setup(cv, s.w * k, s.h * k); const r = P.rng(81); P._k = k;
    const [bx0, by0, bx1, by1] = [o.b[0] * w, o.b[1] * h, o.b[2] * w, o.b[3] * h], [wx0, wy0, wx1, wy1] = [o.win[0] * w, o.win[1] * h, o.win[2] * w, o.win[3] * h];
    const path = pts => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); };
    const poly = (pts, fill) => { ctx.fillStyle = fill; path(pts); ctx.fill(); };
    /* the planes are drawn from the hand-off camera (vanishing point at the screen centre, on the arcade's horizon), the camera the 3D room projects
       this plate from: the corners where walls meet floor and ceiling run to that point, so the 3D room and the flat plate show the same room */
    const vx = w / 2, vy = h * (o.hy ?? .56), Fp = h * (o.F ?? .9), far = 40, ray = (x, y) => [x + (x - vx) * far, y + (y - vy) * far];
    const ceil = [[bx0, by0], [bx1, by0], ray(bx1, by0), ray(bx0, by0)], left = [[bx0, by1], [bx0, by0], ray(bx0, by0), ray(bx0, by1)], right = [[bx1, by0], [bx1, by1], ray(bx1, by1), ray(bx1, by0)], back = [[bx0, by0], [bx1, by0], [bx1, by1], [bx0, by1]], floor = [[bx1, by1], [bx0, by1], ray(bx0, by1), ray(bx1, by1)];
    poly(ceil, P.linear(ctx, [[0, '#CFC1AA'], [1, '#DDD1BD']], 0, 0, 0, by0));
    poly(left, P.linear(ctx, [[0, '#CDBFA8'], [1, '#DED3C0']], 0, 0, bx0, 0));
    poly(right, P.linear(ctx, [[0, '#BBAA92'], [1, '#D2C5AF']], w, 0, bx1, 0));
    poly(back, P.linear(ctx, [[0, '#E6DCCB'], [.6, '#E9DCCB'], [1, '#D8C4B4']], 0, by0, 0, by1));
    /* wood floor: boards in true perspective from the same camera, evaluated per pixel with the plank pattern the 3D room uses past the plate (scene3d planks()) */
    { const W2 = ctx.canvas.width, H2 = ctx.canvas.height, sx = W2 / w, sy = H2 / h, y0 = Math.max(0, Math.floor(by1 * sy)), oc = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(W2, H2) : Object.assign(document.createElement('canvas'), { width: W2, height: H2 });
      const ox = oc.getContext('2d'), id = ox.createImageData(W2, Math.max(1, H2 - y0)), D = id.data, De = .93 * Fp / Math.max(1, by1 - vy), rb = [-(bx1 - vx) / Fp * De, -(bx0 - vx) / Fp * De, De], c = [0, 0, 0];
      for (let Y = y0; Y < H2; Y++) { const py = (Y + .5) / sy, Z = .93 * Fp / Math.max(.5, py - vy), fw = [Z / Fp / sx, Z * Z / (.93 * Fp) / sy];
        for (let X = 0; X < W2; X++) { P.planks(-((X + .5) / sx - vx) * Z / Fp, Z, fw, rb, c); const i = ((Y - y0) * W2 + X) * 4; D[i] = c[0] * 255; D[i + 1] = c[1] * 255; D[i + 2] = c[2] * 255; D[i + 3] = 255; } }
      ox.putImageData(id, 0, y0); ctx.save(); path(floor); ctx.clip(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(oc, 0, 0); ctx.restore(); }
    /* the night through the glass: sky, a few soft stars up top, a moonlit cloud low in the lower-left pane, the horizon and the dark sea with faint moonlight */
    { const ww = wx1 - wx0, wh = wy1 - wy0, hz = wy0 + wh * .76, rn = P.rng(97);
      ctx.save(); ctx.beginPath(); ctx.rect(wx0, wy0, ww, wh); ctx.clip();
      ctx.fillStyle = P.linear(ctx, [[0, '#0B1226'], [.55, '#151E38'], [.97, '#2B375A'], [1, '#334066']], 0, wy0, 0, hz); ctx.fillRect(wx0, wy0, ww, hz - wy0);
      ctx.fillStyle = P.linear(ctx, [[0, '#1C2644'], [.25, '#141C35'], [1, '#0B1124']], 0, hz, 0, wy1); ctx.fillRect(wx0, hz, ww, wy1 - hz);
      { const hg = ctx.createLinearGradient(0, hz - wh * .1, 0, hz + wh * .08); hg.addColorStop(0, 'rgba(150,170,214,0)'); hg.addColorStop(.55, 'rgba(178,196,232,.24)'); hg.addColorStop(1, 'rgba(110,130,180,0)'); ctx.fillStyle = hg; ctx.fillRect(wx0, hz - wh * .1, ww, wh * .18); }
      
      if (P.cloud10 && P.cloudPal10) P.cloud10(ctx, wx0 + ww * .16, wy0 + wh * .6, ww * .16, rn, Object.assign({}, P.cloudPal10.night, { lit: [184, 196, 222], mid: [92, 106, 140], alpha: .9 }));
      else blob(ctx, wx0 + ww * .27, wy0 + wh * .6, ww * .14, wh * .035, 'rgba(150,164,196,.5)', 6 * k);
      for (let i = 0; i < 26; i++) { const t = Math.pow(rn(), 1.4), y = hz + 2 * k + t * (wy1 - hz - 4 * k), x = wx0 + ww * (.62 + (rn() - .5) * (.08 + t * .5)); ctx.fillStyle = `rgba(206,214,232,${(.04 + rn() * .07).toFixed(3)})`; ctx.fillRect(x, y, (3 + t * 10 + rn() * 6) * k, (.7 + t * 1.2) * k); }
      for (let i = 0; i < 40; i++) { const t = rn(), y = hz + t * (wy1 - hz); ctx.fillStyle = `rgba(${rn() < .5 ? '30,42,74' : '10,16,34'},.35)`; ctx.fillRect(wx0 + rn() * ww, y, (6 + t * 22) * k, (.8 + t * 1.6) * k); }
      /* very faint warm reflection of the room light on the glass, strongest at the top corner */
      const rg = ctx.createRadialGradient(wx1, wy0, 0, wx1, wy0, Math.max(ww, wh) * .75); rg.addColorStop(0, 'rgba(255,226,186,.16)'); rg.addColorStop(.5, 'rgba(255,226,186,.05)'); rg.addColorStop(1, 'rgba(255,226,186,0)'); ctx.fillStyle = rg; ctx.fillRect(wx0, wy0, ww, wh);
      ctx.restore(); }
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const fx = (x, y) => [vx + (x - vx) * ((h - vy) / (y - vy)), h];
    const a = fx(wx0 - w * .02, by1 + 1), b = fx(wx1 + w * .03, by1 + 1);

    ctx.restore();
    blob(ctx, bx0, (by0 + by1) / 2, w * .02, (by1 - by0) * .6, 'rgba(90,70,50,.18)', 20 * k);
    blob(ctx, bx1, (by0 + by1) / 2, w * .02, (by1 - by0) * .6, 'rgba(90,70,50,.22)', 20 * k);
    const win = [[wx0, wy0], [wx1, wy0], [wx1, wy1], [wx0, wy1]], inW = (x, y) => x > wx0 && x < wx1 && y > wy0 && y < wy1;
    const each = (opt, noFloor) => [ceil, left, right, back, floor].forEach(pl => { if (noFloor && pl === floor) return; { ctx.save(); path(pl); if (pl === back) { ctx.rect(wx1, wy0, wx0 - wx1, wy1 - wy0); ctx.clip('evenodd'); } else ctx.clip(); P.overpaint(ctx, w, h, Object.assign({}, opt, { mask: (x, y) => inside(pl, x, y) && (pl === win || pl !== back || !inW(x, y)) }), r); ctx.restore(); } });
    /* the floor keeps only a light brush pass along its boards, so the board edges and joints stay crisp (heavy strokes smeared them into a flat brown) */
    each({ len: [14, 42], wid: [5, 13], a: [.3, .6], ang: () => (r() - .5) * .3 + Math.PI / 2, area: 330, jit: 7 }, true);
    each({ len: [5, 16], wid: [2, 5], a: [.25, .5], ang: () => r() * 3, area: 900, jit: 11 }, true);
    ctx.save(); path(floor); ctx.clip(); P.overpaint(ctx, w, h, { len: [10, 30], wid: [1.5, 3.5], a: [.08, .18], ang: (x, y) => Math.atan2(y - vy, x - vx), angJ: .04, bend: .05, area: 700, jit: 6, mask: (x, y) => inside(floor, x, y) }, r); ctx.restore();
    ctx.fillStyle = 'rgba(40,24,16,.35)'; ctx.fillRect(bx0, by1 - 8 * k, bx1 - bx0, 8 * k);
    /* window frame last, so no plane's brushwork paints over it; the sill casts a soft shadow on the wall below */
    { const fb = 14 * k, sh = 12 * k, so = 24 * k; blob(ctx, (wx0 + wx1) / 2, wy1 + fb + sh + 6 * k, (wx1 - wx0) / 2 + so, 9 * k, 'rgba(60,40,28,.28)', 8 * k); }
    { const fb = 14 * k, mb = 10 * k; ctx.fillStyle = '#EFE6D6'; ctx.fillRect(wx0 - fb, wy0 - fb, wx1 - wx0 + 2 * fb, fb); ctx.fillRect(wx0 - fb, wy1, wx1 - wx0 + 2 * fb, fb); ctx.fillRect(wx0 - fb, wy0, fb, wy1 - wy0); ctx.fillRect(wx1, wy0, fb, wy1 - wy0);
      ctx.fillRect((wx0 + wx1) / 2 - mb / 2, wy0, mb, wy1 - wy0); ctx.fillRect(wx0, wy0 + (wy1 - wy0) * .44 - mb / 2, wx1 - wx0, mb); }
    /* frame depth: inner reveal lit on the left and top-left, shaded on the right and underneath; a sill below */
    { const fb = 14 * k, d = 4 * k, sh = 12 * k, so = 24 * k;
      ctx.fillStyle = '#FBF6EC'; ctx.fillRect(wx0, wy0, d, wy1 - wy0); ctx.fillStyle = '#F6F0E4'; ctx.fillRect(wx0, wy0, wx1 - wx0, d * .7);
      ctx.fillStyle = '#D2C5B0'; ctx.fillRect(wx1 - d, wy0, d, wy1 - wy0); ctx.fillStyle = '#DBCFBB'; ctx.fillRect(wx0, wy1 - d * .7, wx1 - wx0, d * .7);
      ctx.fillStyle = P.linear(ctx, [[0, '#F6EFE3'], [.35, '#EAE0CF'], [1, '#CFC1AA']], 0, wy1 + fb, 0, wy1 + fb + sh); ctx.fillRect(wx0 - fb - so, wy1 + fb, wx1 - wx0 + 2 * (fb + so), sh);
      ctx.fillStyle = 'rgba(255,252,244,.8)'; ctx.fillRect(wx0 - fb - so, wy1 + fb, wx1 - wx0 + 2 * (fb + so), 1.2 * k);
      ctx.fillStyle = 'rgba(70,48,34,.35)'; ctx.fillRect(wx0 - fb - so, wy1 + fb + sh - 1.2 * k, wx1 - wx0 + 2 * (fb + so), 1.2 * k); }
  };
})();

export {};
