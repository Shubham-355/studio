/* figures7: the four founders in the desert arcade, painted as illustrated figures (body plate + head plate).
   Light comes the way the arcade's sun does (scene3d LS: high, from screen left, a little from behind), so every form has a warm
   rim on its left contour, its core shadow on the right turning violet like the floor shadows, and a faint warm bounce from the
   floor along the lower right. One viewpoint per figure: v0 and v2 stand facing us (an apple and a dove hide their faces),
   v1 sits in three-quarter view reading a paper held up in front of his face, v3 sits with his back to us looking down the hall.
   Painted at the screen's pixel density (2x per device pixel, capped at 5x) so they stay crisp when the camera passes close. */
(function () {
  const P = window.Painter; if (!P || P.fig7) return; P.fig7 = 1;
  const hex = P.hex;
  const C = c => typeof c === 'string' ? (c[0] === '#' ? hex(c) : c.match(/[\d.]+/g).slice(0, 3).map(Number)) : c;
  const mix = (a, b, t) => { a = C(a); b = C(b); return a.map((v, i) => v + (b[i] - v) * t); };
  const css = (c, al = 1) => { c = C(c); return `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${al})`; };
  const SUN = '#FFD49C', SHV = '#26162C', BNC = '#D27C50';
  const scaleK = () => Math.min(5, 2 * Math.min(3, Math.max(1, (typeof devicePixelRatio !== 'undefined' && devicePixelRatio) || 1)));

  /* Catmull-Rom path through points; a point [x, y, 1] is a corner */
  const crv = (ctx, pts, closed = true) => {
    const n = pts.length; ctx.moveTo(pts[0][0], pts[0][1]); const N = closed ? n : n - 1;
    for (let i = 0; i < N; i++) {
      const p1 = pts[i], p2 = pts[(i + 1) % n], p0 = !closed && i === 0 ? p1 : pts[(i - 1 + n) % n], p3 = !closed && i === n - 2 ? p2 : pts[(i + 2) % n];
      const c1 = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], p2[0], p2[1]);
    }
    if (closed) ctx.closePath();
  };
  const samp = (pts, m = 8) => {
    const out = [], n = pts.length;
    for (let i = 0; i < n - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
      for (let k = 0; k < m; k++) { const t = k / m, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); }
    }
    out.push([pts[n - 1][0], pts[n - 1][1]]); return out;
  };
  const bbox = pts => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; pts.forEach(p => { a = Math.min(a, p[0]); b = Math.min(b, p[1]); c = Math.max(c, p[0]); d = Math.max(d, p[1]); }); return [a, b, c, d]; };
  const mirror = pts => pts.map(p => [300 - p[0], p[1], p[2]]).reverse();
  const off = (pts, dx, dy) => pts.map(p => [p[0] + dx, p[1] + dy, p[2]]);

  const kit = (ctx0, K, W, H) => {
    let ctx = ctx0;
    /* soft marks (blurred rims, shadows, folds) are drawn at about 1.6 px per unit into a scratch canvas and scaled up: they are soft anyway,
       and a canvas blur at full density costs about twenty times more */
    let KB = K, scr = null;
    const B = b => `blur(${(b * KB).toFixed(2)}px)`;
    const soft = (bb, blur, draw) => {
      if (blur * K < 1.6 || KB !== K) { draw(); return; }
      const m = ctx.getTransform(), pad = blur * 3 + 2, cs = [[bb[0] - pad, bb[1] - pad], [bb[2] + pad, bb[1] - pad], [bb[0] - pad, bb[3] + pad], [bb[2] + pad, bb[3] + pad]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
      const x0 = Math.max(0, Math.floor(Math.min(...cs.map(p => p[0])))), y0 = Math.max(0, Math.floor(Math.min(...cs.map(p => p[1])))), x1 = Math.min(W * K, Math.ceil(Math.max(...cs.map(p => p[0])))), y1 = Math.min(H * K, Math.ceil(Math.max(...cs.map(p => p[1]))));
      if (x1 <= x0 || y1 <= y0) return;
      const r = Math.min(1, 1.6 / K), w = Math.max(1, Math.ceil((x1 - x0) * r)), h = Math.max(1, Math.ceil((y1 - y0) * r));
      if (!scr) scr = document.createElement('canvas'); scr.width = w; scr.height = h;
      const main = ctx, sx = scr.getContext('2d'); sx.setTransform(r * m.a, r * m.b, r * m.c, r * m.d, r * (m.e - x0), r * (m.f - y0));
      ctx = sx; KB = K * r; try { draw(); } finally { ctx = main; KB = K; }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(scr, 0, 0, w, h, x0, y0, w / r, h / r); ctx.restore();
    };
    const shp = pts => { ctx.beginPath(); crv(ctx, pts, true); };
    const fill = (pts, col) => { shp(pts); ctx.fillStyle = col; ctx.fill(); };
    /* a crescent along the side of a shape away from (dx, dy): rims and core shadows */
    const edge = (pts, dx, dy, col, blur) => { const b = bbox(pts), m = Math.abs(dx) + Math.abs(dy) + blur * 3 + 4; soft(b, blur, () => { ctx.save(); ctx.fillStyle = col; if (blur) ctx.filter = B(blur); ctx.beginPath(); ctx.rect(b[0] - m, b[1] - m, b[2] - b[0] + 2 * m, b[3] - b[1] + 2 * m); crv(ctx, off(pts, dx, dy), true); ctx.fill('evenodd'); ctx.restore(); }); };
    const inside = (pts, fn) => { ctx.save(); shp(pts); ctx.clip(); fn(); ctx.restore(); };
    /* a lit, shaded form: light-to-shadow gradient, warm rim on the lit contour, violet core shadow, floor bounce */
    const form = (pts, c, o = {}) => {
      const b = bbox(pts), w = b[2] - b[0], h = b[3] - b[1], cc = C(c), dkc = .3 * cc[0] + .59 * cc[1] + .11 * cc[2] < 80 ? .38 : 1, L = (o.L ?? .26) * dkc, D = (o.D ?? .42) * (dkc < 1 ? .7 : 1);
      ctx.save(); shp(pts);
      const g = ctx.createLinearGradient(b[0] + w * (o.g0 ?? 0), b[1] + h * (o.gy0 ?? 0), b[0] + w * (o.g1 ?? 1), b[1] + h * (o.gy0 ?? 0) + w * (o.gy ?? .25));
      /* shadows darken the cloth's own colour and only lean a little toward the violet of the floor shadows, so charcoal stays charcoal and navy stays navy */
      const sh = mix(cc.map(x => x * (1 - D * .8)), SHV, D * .3);
      g.addColorStop(0, css(mix(c, SUN, L))); g.addColorStop(o.m ?? .36, css(c)); g.addColorStop(o.m2 ?? .82, css(sh)); g.addColorStop(1, css(mix(sh, BNC, o.bn ?? .1)));
      ctx.fillStyle = g; ctx.fill(); ctx.clip();
      if (o.pre) o.pre(b);
      const rw = o.rim ?? 2; if (rw) edge(pts, rw, rw * (o.rdy ?? .55), css(mix(c, SUN, .75), o.ra ?? .55), o.rb ?? rw * .5);
      const ow = o.occ ?? 6; if (ow) edge(pts, -ow, -ow * .15, css(mix(cc.map(x => x * .35), SHV, .35), o.oa ?? .38), o.ob ?? ow * .6);
      if (o.top) edge(pts, 0, o.top, css(mix(c, SUN, .6), o.ta ?? .3), o.top * .6);
      if (o.fn) o.fn(b);
      ctx.restore();
    };
    /* a tapered brush mark along a curve */
    const lens = (pts, w, col, blur = 0, pw = .7) => {
      const s = samp(pts), Lf = [], R = [];
      s.forEach((p, i) => { const a = s[Math.max(0, i - 1)], c = s[Math.min(s.length - 1, i + 1)], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1, u = i / (s.length - 1), ww = w / 2 * Math.pow(Math.sin(Math.PI * u), pw);
        Lf.push([p[0] - dy / l * ww, p[1] + dx / l * ww]); R.push([p[0] + dy / l * ww, p[1] - dx / l * ww]); });
      const bb = bbox(s); bb[0] -= w; bb[1] -= w; bb[2] += w; bb[3] += w; R.reverse();
      soft(bb, blur, () => { ctx.save(); if (blur) ctx.filter = B(blur); ctx.fillStyle = col; ctx.beginPath(); Lf.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); R.forEach(p => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.restore(); });
    };
    /* a cloth fold: a dark valley with a lit ridge beside it on the sun side */
    const fold = (pts, w, a = .4, o = {}) => { lens(pts, w, css(o.dk || SHV, a), w * .3 + .25); if (o.l !== 0) lens(off(pts, -w * .55, -w * .3), w * .6, css(o.lt || SUN, a * (o.l ?? .4)), w * .2 + .2); };
    const line = (pts, w, col, blur = 0, closed = false) => { const bb = bbox(pts); bb[0] -= w; bb[1] -= w; bb[2] += w; bb[3] += w; soft(bb, blur, () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (blur) ctx.filter = B(blur); ctx.beginPath(); crv(ctx, pts, closed); ctx.stroke(); ctx.restore(); }); };
    const blob = (x, y, rx, ry, col, blur = 0, rot = 0) => { const q = Math.max(rx, ry); soft([x - q, y - q, x + q, y + q], blur, () => { ctx.save(); if (blur) ctx.filter = B(blur); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, 7); ctx.fill(); ctx.restore(); }); };
    /* woven cloth: a fine twill in device pixels, clipped to the garment */
    let pat = null;
    const twill = (pts, a = .035) => {
      if (!pat) { const n = Math.max(3, Math.round(1.3 * K)), pc = document.createElement('canvas'); pc.width = n; pc.height = n; const x = pc.getContext('2d');
        x.strokeStyle = 'rgba(255,240,220,1)'; x.lineWidth = Math.max(1, K * .35); x.beginPath(); x.moveTo(-1, n + 1); x.lineTo(n + 1, -1); x.stroke();
        x.strokeStyle = 'rgba(0,0,0,1)'; x.beginPath(); x.moveTo(-1, n * .5 + 1); x.lineTo(n * .5 + 1, -1); x.moveTo(n * .5 - 1, n + 1); x.lineTo(n + 1, n * .5 - 1); x.stroke(); pat = ctx.createPattern(pc, 'repeat'); }
      ctx.save(); shp(pts); ctx.clip(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = pat; ctx.fillRect(0, 0, W * K, H * K); ctx.restore();
    };
    /* five-finger hand. Local frame: wrist at the origin, fingers toward +y, thumb on the +x side.
       pose 'hang': relaxed, fingers gently curled; 'grip': fingers wrapped over an edge, thumb behind it */
    const hand = (x, y, ang, s, mir, skin, pose = 'hang') => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s * (mir ? -1 : 1), s);
      const sk = C(skin), lit = mix(sk, SUN, .3), dk = mix(sk, SHV, .45), mid = mix(sk, SHV, .12), grip = pose === 'grip';
      const L = grip ? [9.5, 10.5, 10, 8] : [12.5, 13.8, 12.8, 10.2], cu = grip ? 1.2 : 2.6;
      for (let i = 3; i >= 0; i--) {
        const bx = 4.6 - i * 3.55, by = grip ? 11.5 : 13, l = L[i], pts = [[bx, by], [bx + cu * .15, by + l * .5], [bx + cu * .6, by + l * .85], [bx + cu, by + l]], w = [3.5, 3.7, 3.4, 3][i];
        const tip = pts.slice(2);
        line(pts.slice(0, 3), w + .6, css(mix(dk, SHV, .2), .8)); line(tip, w * .82 + .6, css(mix(dk, SHV, .2), .8));
        line(pts.slice(0, 3), w, css(mix(mid, SHV, i * .07))); line(tip, w * .82, css(mix(mid, SHV, i * .07 + .04)));
        line(off(pts, -.7, 0).slice(0, 3), w * .3, css(lit, .5), .25);
        blob(bx + cu * .9, by + l - 1.5, w * .22, w * .3, css(mix(sk, '#FFE8D6', .35), .4), .2);
        line([[bx - w * .45, by + l * .48], [bx + w * .4, by + l * .5]], .45, css(dk, .45));
      }
      const palm = grip ? [[-4.6, -1], [4.6, -1], [6.8, 6], [7.2, 11.5], [3, 13.6], [-2.5, 13.8], [-6.6, 11.5], [-6, 5]] : [[-4.6, -1], [4.6, -1], [7, 6], [7.6, 12.6], [4, 15.2], [-1, 15.6], [-4.5, 15], [-6.8, 12.2], [-6.2, 5]];
      form(palm, mid, { L: .3, D: .38, rim: .9, occ: 2.4, rb: .4, g0: 0, g1: 1, gy: .1 });
      for (let i = 0; i < 4; i++) blob(4.6 - i * 3.55, grip ? 11.4 : 12.8, 1.3, .8, css(lit, .4), .3);
      line([[-2, 2], [-1.5, 8]], .5, css(dk, .3), .3); line([[2, 2], [2.4, 8.5]], .5, css(dk, .25), .3);
      if (!grip) { const th = [[5.8, 2.5], [8.6, 8.5], [9.2, 14], [7.6, 18.6]]; line(th, 5, css(mix(dk, SHV, .15))); line(th, 4.1, css(mid)); line(off(th, -.8, 0).slice(0, 3), 1.4, css(lit, .5), .3); blob(7.9, 17.4, 1.2, 1.5, css(mix(sk, '#FFE8D6', .45), .7), .15); }
      ctx.restore();
    };
    /* a turned chair leg or post from (x0, y0) to (x1, y1) */
    const turned = (x0, y0, x1, y1, w, wood, prof = [1, .7, 1.1, .72, .62, .58, .5]) => {
      const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, Lp = [], Rp = [], n = prof.length - 1;
      prof.forEach((k, i) => { const t = i / n, px = x0 + dx * t, py = y0 + dy * t; Lp.push([px + nx * w * k / 2, py + ny * w * k / 2]); Rp.push([px - nx * w * k / 2, py - ny * w * k / 2]); });
      const pts = [...Lp, ...Rp.reverse()];
      ctx.save(); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
      const g = ctx.createLinearGradient(x0 - nx * w, y0 - ny * w, x0 + nx * w, y0 + ny * w);
      g.addColorStop(0, css(mix(wood, SHV, .5))); g.addColorStop(.45, css(wood)); g.addColorStop(.72, css(mix(wood, SUN, .38))); g.addColorStop(1, css(mix(wood, SHV, .2)));
      ctx.fillStyle = g; ctx.fill(); ctx.clip();
      for (let i = 1; i < n; i++) { const t = i / n; if (prof[i] > prof[i - 1] || i === 1) { const px = x0 + dx * t, py = y0 + dy * t; line([[px + nx * w, py + ny * w], [px - nx * w, py - ny * w]], .7, css(SHV, .45)); line([[px + nx * w, py + ny * w - .9], [px - nx * w, py - ny * w - .9]], .5, css(SUN, .35)); } }
      ctx.restore();
    };
    return { B, shp, fill, edge, inside, form, lens, fold, line, blob, twill, hand, turned };
  };

  const skinC = ['#C99A7A', '#8A5E48', '#E2B898', '#B07A5A'];
  const coatC = ['#2A2C33', '#4A3A36', '#26335A', '#3E4A44'];
  const shirtC = ['#F3EEE4', '#F3EEE4', '#E9DDC3', '#E9DDC3'];
  const tieC = ['#A8242A', '#5A2A2C', '#7A2A2E', '#2F6F7A'];
  const sqC = ['#E9DDC3', '#C98E4E', '#A8242A', '#5E9C8E'];
  const WOOD = '#8A5A36';

  /* standing figure facing us (v0 charcoal overcoat, v2 navy coat with the left hand in its pocket) */
  const stand = (ctx, k, v) => {
    const { form, fold, lens, line, blob, twill, hand, inside, fill } = k;
    const coat = C(coatC[v]), trou = mix(coat, SHV, .12), sk = skinC[v], pocket = v === 2;
    // trousers
    const legL = [[122, 286], [148, 286], [147.5, 330], [146.5, 372], [147, 392], [136, 395], [124, 392], [123.5, 350], [123, 310]], legR = mirror(legL);
    form(legL, trou, { L: .24, D: .4, rim: 1.6, occ: 5 }); form(legR, mix(trou, SHV, .1), { L: .14, D: .45, rim: 1, occ: 6 });
    [legL, legR].forEach((lg, i) => { const cx = i ? 165 : 135, sd = i ? 1 : -1;
      inside(lg, () => { lens([[cx, 300], [cx + sd * .4, 340], [cx + sd * .8, 384]], 2.2, css(SUN, i ? .1 : .2), .5); lens([[cx + 2, 300], [cx + 2 + sd * .4, 340], [cx + 2 + sd * .8, 384]], 1.8, css(SHV, .35), .6);
        fold([[cx - 10 * sd, 370], [cx - 2 * sd, 376], [cx + 9 * sd, 374]], 2.2, .45); fold([[cx - 9 * sd, 381], [cx, 386], [cx + 9 * sd, 383]], 2, .5); fold([[cx + 6 * sd, 326], [cx + 9 * sd, 352]], 1.6, .25); }); });
    // shoes: seen from a little above, toes turned out, with a soft contact shadow under the soles
    blob(151, 403.5, 30, 3.2, css(SHV, .5), 2.2); blob(158, 405, 26, 3, css(SHV, .22), 3);
    [[134, -1], [166, 1]].forEach(([x, d]) => {
      const sh = [[x - 12 * d, 390], [x + 11 * d, 390], [x + 14 * d, 395], [x + 13 * d, 400.5], [x + 4 * d, 403.5], [x - 7 * d, 403], [x - 13 * d, 399.5], [x - 13.5 * d, 394]].map(p => [p[0], p[1]]);
      const pts = d < 0 ? sh : sh.slice().reverse();
      form(pts, '#24201E', { L: .3, D: .5, rim: 1.1, occ: 3, gy: .6, g0: d < 0 ? 0 : .1 });
      inside(pts, () => { lens([[x - 11 * d, 401], [x, 403.6], [x + 12 * d, 400]], 1.6, css('#0A0808', .7), .2); blob(x - 3 * d, 396.5, 5.5, 1.8, css('#FFE6C4', .38), .7, -.15 * d); blob(x - 4.5 * d, 396, 2, .7, css('#FFF4E4', .5), .2); line([[x - 9 * d, 392.5], [x, 391.8], [x + 9 * d, 392.6]], .7, css('#000', .35), .3); });
      lens([[x - 13 * d, 402.6], [x, 404.6], [x + 13.5 * d, 401.5]], 1.3, css('#4A3A30', .6), .2);
    });
    // coat body
    const body = [[138, 2], [121, 9], [104, 15], [96, 24], [96, 44], [99, 72], [103, 128], [101, 190], [96, 250], [91, 298, 1], [120, 302.5], [150, 301], [180, 302.5], [209, 298, 1], [204, 250], [199, 190], [197, 128], [201, 72], [204, 44], [204, 24], [196, 15], [179, 9], [162, 2]];
    form(body, coat, { L: .2, D: .44, rim: 1.8, occ: 9, ob: 6, top: 2.5, m: .32, fn: () => {
      twill(body);
      // lower front opening showing the trousers, darts, pull lines from the button, hem ripples
      fill([[150, 206], [145.6, 301.5], [156.8, 301.5], [151.5, 230]], css(mix(trou, SHV, .45)));
      line([[149.6, 82], [150, 140], [150.4, 206], [145.6, 301]], 1.4, css(SHV, .7), .3); lens([[147.6, 84], [148, 150], [147.2, 206], [143.4, 300]], 1.6, css(SUN, .14), .5);
      line([[150.4, 206], [156.6, 301]], 1, css(SHV, .55), .3);
      fold([[123, 104], [121, 150], [122, 196]], 2.4, .22); fold([[178, 104], [180, 150], [179, 196]], 2.6, .3, { l: .15 });
      fold([[103, 60], [118, 74], [138, 92]], 2.4, .26); fold([[197, 60], [182, 74], [160, 92]], 2.6, .34, { l: .15 });
      fold([[154, 98], [168, 92], [184, 86]], 1.8, .22, { l: .15 }); fold([[154, 138], [170, 133], [188, 128]], 1.8, .2, { l: .15 }); fold([[154, 178], [172, 176], [190, 172]], 1.6, .18, { l: .15 });
      fold([[112, 236], [109, 268], [106, 298]], 2.6, .28); fold([[130, 250], [131, 298]], 2, .18); fold([[188, 236], [191, 268], [195, 298]], 2.8, .34, { l: .12 }); fold([[170, 252], [170, 298]], 2, .2, { l: .1 });
      lens([[92, 297], [120, 301.5], [150, 300], [180, 301.5], [208, 297]], 3, css(SHV, .4), 1.2);
    } });
    // flap pockets (v2's left hand goes into the right one)
    const flap = (x0, x1, y, sl) => { const f = [[x0, y, 1], [x1, y + sl, 1], [x1 + .5, y + sl + 10, 1], [x0 + .3, y + 10.4, 1]];
      lens([[x0, y + 11], [x1, y + sl + 11]], 3.2, css(SHV, .5), 1.2); form(f, mix(coat, SUN, .04), { L: .25, D: .3, rim: .8, occ: 2, rb: .4 }); line([[x0 + .5, y + .4, 1], [x1 - .5, y + sl + .4, 1]], .7, css(SUN, .3), .2); line([[x0 + .3, y + 10.4], [x1 + .5, y + sl + 10]], .8, css(SHV, .6), .2); };
    // shirt, collar, tie
    const shirt = C(shirtC[v]);
    fill([[136, 0], [164, 0], [158, 50], [150, 82], [142, 50]], css(mix(shirt, SHV, .12)));
    lens([[136, 4], [146, 40], [150, 80]], 7, css(SHV, .3), 2.4); lens([[164, 4], [154, 40], [150, 80]], 6, css(SHV, .45), 2.4);
    const tie = C(tieC[v]);
    form([[146.5, 14], [153.5, 14], [155.5, 40], [155, 66], [150, 82, 1], [145, 66], [144.5, 40]], tie, { L: .3, D: .45, rim: .8, occ: 3, rb: .4, fn: () => { for (let y = 20; y < 80; y += 5) line([[143, y + 3], [157, y - 2]], .55, css(SUN, .14)); lens([[151, 16], [152, 50], [151, 78]], 1.6, css(SHV, .35), .6); } });
    form([[145.4, 5], [154.6, 5], [154, 14.5], [150, 16], [146, 14.5]], tie, { L: .35, D: .4, rim: .7, occ: 2.5, rb: .3, fn: () => lens([[147, 13], [150, 9], [153, 13]], 1.2, css(SHV, .35), .4) });
    const colL = [[139, -3, 1], [146.2, 6, 1], [143.5, 20, 1], [136.5, 8]], colR = mirror(colL);
    form(colL, shirt, { L: .2, D: .2, rim: .6, occ: 1.5, rb: .3 }); form(colR, mix(shirt, SHV, .08), { L: .1, D: .25, rim: .4, occ: 2, rb: .3 });
    line([[139, -3], [146.2, 6], [143.5, 20]], .6, css(SHV, .35), .2); line([[161, -3], [153.8, 6], [156.5, 20]], .6, css(SHV, .4), .2);
    // coat collar standing behind the neck, then the lapels
    form([[129, 7], [134, 0], [141, -3], [159, -3], [166, 0], [171, 7], [160, 3], [140, 3]], mix(coat, SHV, .2), { L: .18, D: .3, rim: .8, occ: 2.5, rb: .4 });
    const lapL = [[137, 3, 1], [125, 10], [116, 22], [113, 33, 1], [120.5, 37.5, 1], [131, 58], [148.5, 82, 1], [142, 50], [138.5, 22]], lapR = mirror(lapL);
    form(lapL, mix(coat, SUN, .07), { L: .32, D: .3, rim: 1.4, occ: 3, rb: .5, g0: 0, g1: 1, gy: .5 });
    form(lapR, mix(coat, SHV, .12), { L: .1, D: .42, rim: .6, occ: 4, rb: .4, g0: 0, g1: 1, gy: .5 });
    [[lapL, -1], [lapR, 1]].forEach(([lp, d]) => {
      line([[150 + d * 34, 30], [150 + d * 29.5, 37.5]], .9, css(SHV, .7), .2);
      lens([[150 + d * 12.6, 5], [150 + d * 11.4, 30], [150 + d * 7, 58], [150 + d * 1.6, 80]], 1.4, css(SUN, d < 0 ? .3 : .12), .4);
      line(lp.slice(1, 4), .7, css(SHV, .5), .2); line(lp.slice(4, 7), .7, css(SHV, .55), .2);
      ctx.save(); ctx.setLineDash([1.1, 1.5]); line(off(lp.slice(4, 7), d * -1.6, .4), .45, css(SUN, d < 0 ? .4 : .2)); ctx.restore();
    });
    // chest welt pocket and pocket square on the figure's left breast
    { const y = 104; lens([[160, y + 3], [184, y + 1]], 2.4, css(SHV, .45), .6); line([[160, y + 1.5], [184, y - .5]], .6, css(SUN, .25));
      const q = C(sqC[v]); form([[163, y + 2, 1], [166.5, y - 5.5], [170, y + .2], [173.5, y - 6.5], [177.5, y - .5], [181, y + 1, 1]], q, { L: .35, D: .35, rim: .5, occ: 1.4, rb: .2 }); }
    // buttons
    [96, 136, 176].forEach(y => { blob(153.6, y + 1.2, 3.4, 3.1, css(SHV, .45), .7); blob(153, y, 3.1, 3.1, css('#141216')); ctx.save(); ctx.beginPath(); ctx.arc(153, y, 2.5, 0, 7); ctx.strokeStyle = css('#3A3430', .9); ctx.lineWidth = .6; ctx.stroke(); ctx.restore();
      [[-.8, -.8], [.8, -.8], [-.8, .8], [.8, .8]].forEach(([a, b]) => blob(153 + a, y + b, .35, .35, css('#000', .8))); blob(151.9, y - 1.2, .9, .6, css(SUN, .45), .2); });
    flap(109, 138, 204, -1.5); if (!pocket) flap(162, 191, 202.5, 1.5);
    // sleeves
    const slL = [[111, 16], [101, 13], [91, 19], [85, 38], [82.5, 80], [80.5, 126], [81.5, 170], [84, 210], [85.5, 221, 1], [107.5, 221, 1], [108.5, 210], [107.5, 170], [106, 128], [107, 86], [109.5, 52]];
    form(slL, mix(coat, SUN, .03), { L: .3, D: .36, rim: 2.2, ra: .6, occ: 5, m: .3, top: 2, fn: () => { twill(slL);
      fold([[105, 114], [98, 122], [94, 128]], 2.4, .4); fold([[106, 131], [99, 135], [93, 138]], 2, .35); fold([[106, 144], [101, 146]], 1.6, .3);
      fold([[85, 60], [84, 100]], 2.4, .2); fold([[84, 194], [96, 199], [107, 195]], 2, .35); fold([[96, 20], [104, 40], [108, 60]], 2, .2);
      lens([[86, 205], [96, 207], [107, 205]], 2.4, css(SHV, .45), .5); line([[85, 206.5], [107.5, 206.5]], .6, css(SUN, .2));
      [[90.5, 214], [95.5, 214.5]].forEach(([a, b]) => { blob(a, b, 1.5, 1.5, css('#121014')); blob(a - .4, b - .5, .5, .4, css(SUN, .4)); }); } });
    fill([[87, 220.5], [106, 220.5], [105.6, 224.4], [87.4, 224.4]], css(mix(shirt, SHV, .1))); line([[87.4, 224.2], [105.6, 224.2]], .5, css(SHV, .4));
    hand(96.5, 223.5, .05, 1.12, false, sk);
    if (!pocket) {
      const slR = mirror(slL);
      form(slR, mix(coat, SHV, .06), { L: .12, D: .46, rim: 0, occ: 6, m: .26, top: 1.6, bn: .08, fn: () => { twill(slR);
        fold([[195, 114], [202, 122], [206, 128]], 2.4, .45, { l: .15 }); fold([[194, 131], [201, 135], [207, 138]], 2, .4, { l: .15 });
        fold([[216, 194], [204, 199], [193, 195]], 2, .4, { l: .12 });
        lens([[214, 205], [204, 207], [193, 205]], 2.4, css(SHV, .5), .5);
        [[209.5, 214], [204.5, 214.5]].forEach(([a, b]) => blob(a, b, 1.5, 1.5, css('#121014'))); } });
      fill([[213, 220.5], [194, 220.5], [194.4, 224.4], [212.6, 224.4]], css(mix(shirt, SHV, .22)));
      hand(203.5, 223.5, -.05, 1.12, true, mix(sk, SHV, .12));
    } else {
      // the left arm bends and the hand sits in the coat's pocket
      const slR = [[189, 16], [199, 13], [209, 19], [215, 38], [218.5, 80], [221, 124], [217, 158], [204, 186], [192, 211, 1], [174.5, 207, 1], [187, 186], [198.5, 158], [200.5, 128], [193, 86], [190.5, 52]];
      form(slR, mix(coat, SHV, .06), { L: .12, D: .46, rim: 0, occ: 6, m: .26, top: 1.6, bn: .08, fn: () => { twill(slR);
        fold([[201, 118], [208, 128], [214, 132]], 2.6, .45, { l: .15 }); fold([[199, 134], [207, 140], [214, 142]], 2.2, .4, { l: .15 }); fold([[198, 150], [210, 148]], 1.8, .35, { l: .12 });
        fold([[208, 40], [214, 90]], 2.2, .2, { l: .1 }); fold([[192, 190], [200, 196]], 1.8, .35, { l: .12 }); } });
      lens([[176, 204], [184, 206], [192, 208]], 2.4, css(SHV, .5), .5);
      flap(166, 195, 203.5, 2);
      // the thumb stays outside the pocket
      { const th = [[173, 205], [170.5, 210], [171, 215.5]]; line(th, 4.6, css(mix(sk, SHV, .45))); line(th, 3.7, css(mix(sk, SHV, .1))); line(off(th, -.6, 0), 1.1, css(mix(sk, SUN, .3), .5), .3); blob(171.2, 214.4, 1, 1.3, css(mix(sk, '#FFE8D6', .35), .45), .2); }
    }
  };

  /* chair: three-quarter, solid wood. c = corners [far-left, near, right, far] of the seat top; legs to the floor; back posts on two corners */
  const chair = (k, o) => {
    const { form, line, lens, turned, inside, blob } = k, w = C(WOOD), [A, Bn, Cr, D] = o.seat;
    const legTo = (p, dy) => [p[0] + (o.lean || 0), p[1] + dy];
    // contact shadows where the legs meet the floor, then legs and stretchers (back ones first)
    o.legs.forEach(([p, dy, wd]) => blob(legTo(p, dy)[0] + 2, legTo(p, dy)[1] + 1, wd * .9, 2.2, css(SHV, .45), 1.6));
    o.legs.forEach(([p, dy, wd, sh]) => turned(p[0], p[1] + 6, legTo(p, dy)[0], legTo(p, dy)[1], wd, mix(w, SHV, sh)));
    (o.stretch || []).forEach(([a, b, sh]) => { line([a, b], 4.6, css(mix(w, SHV, sh + .15))); line([[a[0], a[1] - .9], [b[0], b[1] - .9]], 1, css(mix(w, SUN, .3), .6)); });
    // seat: top and its edge thickness
    const t = o.thick || 8, top = [[A[0], A[1], 1], [Bn[0], Bn[1], 1], [Cr[0], Cr[1], 1], [D[0], D[1], 1]];
    form([[A[0], A[1], 1], [Bn[0], Bn[1], 1], [Bn[0], Bn[1] + t, 1], [A[0], A[1] + t * .9, 1]], mix(w, SHV, .2), { L: .3, D: .3, rim: .8, occ: 2, gy: 0 });
    form([[Bn[0], Bn[1], 1], [Cr[0], Cr[1], 1], [Cr[0], Cr[1] + t * .9, 1], [Bn[0], Bn[1] + t, 1]], mix(w, SHV, .42), { L: .05, D: .3, rim: .4, occ: 2, gy: 0 });
    form(top, mix(w, SUN, .12), { L: .3, D: .25, rim: 1, occ: 4, gy: .6, fn: b => { for (let i = 0; i < 9; i++) { const u = (i + .5) / 9; line([[A[0] + (D[0] - A[0]) * u, A[1] + (D[1] - A[1]) * u], [Bn[0] + (Cr[0] - Bn[0]) * u, Bn[1] + (Cr[1] - Bn[1]) * u]], .5, css(i % 3 ? SHV : '#3A2010', .2)); } } });
    line([[A[0], A[1] + .3], [Bn[0], Bn[1] + .3]], .8, css(SUN, .55), .2);
    if (o.shadowUnder) lens(o.shadowUnder, 6, css(SHV, .35), 2);
  };
  const chairBack = (k, o) => {
    const { line, turned, form, lens } = k, w = C(WOOD);
    o.posts.forEach(([a, b, wd, sh]) => turned(a[0], a[1], b[0], b[1], wd, mix(w, SHV, sh), [.85, .7, 1, .7, .75, .8, .9]));
    if (o.rail) { const r = o.rail; form(r, mix(w, SUN, .05), { L: .35, D: .35, rim: 1, occ: 3, gy: 1 }); line(r.slice(0, Math.ceil(r.length / 2)), .7, css(SUN, .4), .3); }
    if (o.rail2) form(o.rail2, mix(w, SHV, .15), { L: .25, D: .35, rim: .7, occ: 2, gy: 1 });
    if (o.splat) form(o.splat, mix(w, SHV, .08), { L: .3, D: .35, rim: .8, occ: 3, fn: b => { for (let i = 0; i < 5; i++) line([[b[0] + (b[2] - b[0]) * (i + .5) / 5, b[1]], [b[0] + (b[2] - b[0]) * (i + .4) / 5, b[3]]], .5, css(SHV, .2)); } });
  };

  /* v1: three-quarter view facing screen left, legs crossed, reading a paper held up in front of his face */
  const reader = (ctx, k, v) => {
    const { form, fold, lens, line, blob, twill, hand, inside, fill } = k;
    const coat = C(coatC[v]), trou = mix(coat, SHV, .14), sk = skinC[v], shirt = C(shirtC[v]);
    // chair, seen from the front left: corners far-front (left), near-front, near-back (right), far-back (hidden)
    chair(k, { seat: [[103, 252], [150, 266], [207, 257], [162, 244]], thick: 8,
      legs: [[[162, 244], 136, 8.5, .5], [[103, 252], 136, 9.5, .25], [[207, 257], 133, 9.5, .35], [[150, 266], 134, 10, .1]],
      stretch: [[[106, 342], [150, 352], .2], [[150, 352], [205, 345], .35]] });
    chairBack(k, { posts: [[[206, 258], [211, 128], 9, .3]], rail: [[196, 126, 1], [213, 129, 1], [212.5, 138, 1], [196, 135, 1]] });
    // far leg (his right): planted, thigh toward us-left, shin down to the floor
    const thF = [[196, 236], [160, 236], [120, 240], [104, 247], [101, 262], [114, 270], [160, 266], [198, 262]];
    form(thF, mix(trou, SHV, .12), { L: .18, D: .4, rim: 1.2, occ: 4, gy: 1 });
    const shF = [[101, 256], [120, 262], [117, 300], [113.5, 340], [112.5, 382], [99.5, 383], [99.5, 340], [100, 300]];
    form(shF, mix(trou, SHV, .1), { L: .24, D: .42, rim: 1.5, occ: 5, fn: () => { fold([[104, 268], [112, 272], [118, 268]], 2, .35); fold([[101, 368], [107, 372], [113, 368]], 1.8, .4); lens([[108, 280], [107, 330], [106, 376]], 1.6, css(SUN, .14), .5); } });
    blob(98, 401, 20, 2.6, css(SHV, .45), 2);
    { const sh = [[98, 378], [113, 378], [116, 386], [114, 396], [108, 400], [84, 400.5], [78, 397.5], [81, 392], [96, 387]];
      form(sh, '#22201E', { L: .3, D: .5, rim: 1, occ: 3, gy: .8, fn: () => { blob(88, 394, 6, 1.6, css('#FFE6C4', .35), .6, -.1); lens([[79, 399], [96, 401], [114, 397]], 1.4, css('#000', .6), .2); line([[98, 386], [105, 384], [112, 385]], .6, css('#000', .4)); } }); }
    // far upper arm (his right), mostly behind the torso: only the elbow end shows past the chest
    form([[116, 92], [130, 96], [126, 150], [123, 172], [104, 170], [108, 130]], mix(coat, SHV, .18), { L: .1, D: .45, rim: 1, occ: 4 });
    // torso: jacket in three-quarter, chest to the left, back to the right, seated on the chair
    const tor = [[156, 80], [132, 86], [121, 100], [117, 130], [117, 170], [120, 212], [126, 242], [150, 254], [198, 254], [205, 232], [205, 180], [201, 128], [195, 100], [181, 86]];
    form(tor, coat, { L: .22, D: .44, rim: 1.8, occ: 8, top: 2, fn: () => { twill(tor);
      fill([[146, 82], [160, 82], [150, 140], [140, 156], [136, 128]], css(mix(shirt, SHV, .15)));
      form([[146.5, 86], [151, 86], [146, 140], [140, 156, 1], [139, 136]], C(tieC[v]), { L: .3, D: .4, rim: .5, occ: 2, rb: .3 });
      const lp = [[144, 80, 1], [132, 92], [130, 116], [138, 158, 1], [141, 130], [143, 100]]; form(lp, mix(coat, SUN, .08), { L: .3, D: .3, rim: 1, occ: 2, rb: .4 });
      const lp2 = [[160, 82, 1], [168, 94], [160, 124], [139, 158, 1], [150, 126], [156, 100]]; form(lp2, mix(coat, SHV, .1), { L: .12, D: .35, rim: .5, occ: 3, rb: .4 });
      line([[139, 158], [131, 212], [128, 246]], 1.2, css(SHV, .6), .3); blob(140.5, 166, 2.6, 2.6, css('#141216')); blob(136.5, 200, 2.6, 2.6, css('#141216')); blob(139.7, 165, .7, .5, css(SUN, .4)); blob(135.7, 199, .7, .5, css(SUN, .4));
      fold([[124, 222], [146, 232], [176, 230]], 2.8, .35); fold([[130, 236], [158, 246], [190, 244]], 2.6, .32); fold([[170, 110], [176, 150], [176, 190]], 2.6, .25, { l: .15 });
      fold([[198, 200], [192, 228], [200, 248]], 2.4, .3, { l: .12 }); lens([[200, 104], [204, 170], [203, 240]], 4, css(BNC, .16), 2);
      lens([[164, 140], [178, 138]], 2.2, css(SHV, .4), .5); form([[165, 138, 1], [168, 132.5], [171, 137.4], [174, 132], [177, 137.6, 1]], C(sqC[v]), { L: .3, D: .3, rim: .4, occ: 1, rb: .2 });
    } });
    lens([[118, 252], [150, 258], [205, 256]], 4, css(SHV, .4), 1.6);
    // near leg (his left) crossed over the other knee: thigh, then shin down and to the left with the shoe hanging
    const thN = [[206, 228], [168, 222], [126, 218], [104, 224], [97, 236], [104, 249], [128, 252], [170, 254], [206, 254]];
    form(thN, trou, { L: .26, D: .4, rim: 1.8, occ: 5, gy: 1.2, top: 2, fn: () => { twill(thN);
      fold([[190, 246], [160, 240], [130, 244]], 2.4, .3); fold([[150, 224], [124, 228], [106, 232]], 2, .22); lens([[200, 226], [150, 222], [108, 226]], 2, css(SUN, .2), .6);
      fold([[112, 250], [118, 242], [124, 250]], 1.8, .35); } });
    const shN = [[97, 236], [112, 246], [100, 280], [88, 312], [76, 314], [78, 288], [88, 256]];
    form(shN, mix(trou, SHV, .04), { L: .26, D: .42, rim: 1.6, occ: 4, fn: () => { fold([[101, 246], [94, 252], [99, 260]], 1.8, .35); fold([[84, 300], [90, 306], [96, 300]], 1.6, .4); lens([[96, 256], [88, 284], [82, 306]], 1.6, css(SUN, .16), .5); } });
    fill([[77, 311], [89, 311], [87.5, 318], [78, 318]], css('#1E1B1E'));
    { const sh = [[76, 316], [90, 315], [92, 322], [86, 330], [70, 342], [62, 344], [59, 339], [66, 330]];
      form(sh, '#22201E', { L: .35, D: .5, rim: 1, occ: 2.6, gy: .6, fn: () => { blob(69, 334, 4.5, 1.5, css('#FFE6C4', .4), .5, -.7); lens([[60, 343], [74, 338], [91, 323]], 1.4, css('#000', .55), .2); } }); }
    // far arm (his right): forearm up to the paper's left edge
    const faF = [[56, 48], [71, 49], [96, 96], [120, 144], [123, 166], [104, 170], [84, 122], [56, 64]];
    form(faF, mix(coat, SHV, .1), { L: .2, D: .45, rim: 1.4, occ: 4, fn: () => { fold([[104, 150], [116, 152]], 1.8, .35); fold([[80, 96], [90, 98]], 1.6, .3); } });
    // near arm (his left): upper arm down from the shoulder, elbow, forearm up across the chest to the paper's right edge
    const ua = [[176, 88], [194, 94], [200, 120], [202, 160], [196, 180], [180, 180], [176, 150], [172, 110]];
    form(ua, mix(coat, SHV, .02), { L: .22, D: .42, rim: 1.6, occ: 5, top: 1.5, fn: () => { twill(ua); fold([[180, 150], [192, 156]], 2, .3); } });
    const fa = [[193, 160], [200, 178], [189, 186], [168, 130], [153, 72], [162, 65], [174, 110]];
    form(fa, mix(coat, SUN, .02), { L: .3, D: .4, rim: 1.8, occ: 4, fn: () => { twill(fa); fold([[186, 164], [180, 172], [184, 180]], 2.2, .4); fold([[176, 140], [168, 146]], 2, .35); fold([[166, 112], [158, 116]], 1.8, .3); lens([[152, 74], [164, 67]], 2.2, css(SHV, .45), .5); } });
    fill([[151, 70], [163, 63], [165, 67], [153, 74]], css(mix(shirt, SHV, .15)));
    // the paper: folded broadsheet in three-quarter, outside page toward us; the far half catches the sun
    const pL = [[68, 10, 1], [111, 3, 1], [112, 90, 1], [71, 85, 1]], pR = [[111, 3, 1], [150, .5, 1], [151, 94, 1], [112, 90, 1]];
    const paper = '#EDE5D2';
    form(pL, mix(paper, SUN, .08), { L: .25, D: .12, rim: 1, ra: .5, occ: 4, oa: .2, gy: 0, fn: () => print(k, pL, 0) });
    form(pR, mix(paper, SHV, .08), { L: .05, D: .2, rim: 0, occ: 5, oa: .25, gy: 0, fn: () => print(k, pR, 1) });
    lens([[111, 3], [111.6, 46], [112, 90]], 3, css(SHV, .35), 1.2); line([[68, 10], [111, 3], [150, .5]], .6, css('#FFF8EC', .8));
    line([[150, .5], [151, 94]], .8, css(SHV, .3)); line([[71, 85], [112, 90], [151, 94]], .8, css(SHV, .35));
    lens([[74, 92], [114, 96], [150, 100]], 5, css(SHV, .3), 2.5);
    // hands: fingers wrapped over each edge of the paper (thumbs behind it)
    blob(152, 62, 3, 9, css(SHV, .2), 2);
    hand(161, 61, Math.PI / 2 + .1, 1.1, true, mix(sk, SHV, .05), 'grip');
    hand(60, 50, -Math.PI / 2 + .06, 1.05, false, sk, 'grip');
  };
  /* a few columns of print on a page, following its perspective */
  const print = (k, pg, side) => {
    const { line, fill } = k, [a, b, c, d] = pg, at = (u, w) => [a[0] + (b[0] - a[0]) * u + ((d[0] + (c[0] - d[0]) * u) - (a[0] + (b[0] - a[0]) * u)) * w, a[1] + (b[1] - a[1]) * u + ((d[1] + (c[1] - d[1]) * u) - (a[1] + (b[1] - a[1]) * u)) * w];
    const ink = 'rgba(40,34,30,', hd = side ? [.08, .92] : [.1, .9];
    line([at(hd[0], .09), at(hd[1], .09)], 4.2, ink + '.72)'); line([at(hd[0], .17), at(hd[1] * .8, .17)], 2.4, ink + '.55)');
    const cols = side ? [[.08, .44], [.54, .92]] : [[.1, .46], [.55, .9]];
    cols.forEach(([u0, u1], ci) => { for (let w = .25; w < .94; w += .035) { if (ci === side && w > .3 && w < .52) continue; const r = (Math.sin(w * 91 + ci * 7 + side * 3) + 1) / 2; line([at(u0, w), at(u1 - (r > .85 ? .12 : 0), w)], .9, ink + (.22 + r * .1).toFixed(2) + ')'); } });
    const u0 = side ? .54 : .1, u1 = side ? .92 : .46; fill([at(u0, .27), at(u1, .27), at(u1, .5), at(u0, .5)].map(p => [p[0], p[1], 1]), 'rgba(70,62,56,.45)');
    line([at(.5, .24), at(.5, .94)], .5, ink + '.25)');
  };

  /* v3: seen from behind and to his left, sitting on a chair turned away, looking down the hall */
  const watcher = (ctx, k, v) => {
    const { form, fold, lens, line, blob, twill, hand, inside, fill } = k;
    const coat = C(coatC[v]), trou = mix(coat, SHV, .14), sk = skinC[v];
    // chair turned away: corners left, near (back-left post), right (back-right post), far
    chair(k, { seat: [[98, 258], [150, 271], [203, 258], [150, 245]], thick: 7,
      legs: [[[150, 245], 132, 8, .5], [[98, 258], 128, 9, .3], [[203, 258], 130, 9, .35]], stretch: [[[100, 344], [150, 336], .4]] });
    // legs, forward and away to the left: knees past the seat, shins down to the floor, heels toward us
    const thL = [[150, 238], [112, 234], [94, 238], [88, 250], [96, 260], [150, 262]];
    form(thL, mix(trou, SHV, .1), { L: .24, D: .4, rim: 1.6, occ: 4, top: 1.5 });
    const shFar = [[106, 248], [118, 250], [116, 300], [114, 366], [104, 367], [104, 300]];
    form(shFar, mix(trou, SHV, .3), { L: .1, D: .4, rim: .8, occ: 3 });
    form([[101, 362], [117, 362], [119, 372], [113, 377], [101, 377]], '#1E1C1A', { L: .2, D: .45, rim: .6, occ: 2 });
    const shNear = [[88, 252], [104, 254], [103, 300], [101, 378], [86, 378], [86, 300]];
    form(shNear, mix(trou, SHV, .06), { L: .26, D: .4, rim: 1.6, occ: 4, fn: () => { fold([[90, 270], [96, 276], [102, 272]], 1.8, .3); fold([[88, 364], [94, 368], [101, 364]], 1.8, .4); lens([[92, 260], [91, 320], [91, 372]], 1.6, css(SUN, .15), .5); } });
    blob(95, 393, 13, 2.2, css(SHV, .45), 1.8); blob(110, 377.5, 9, 1.8, css(SHV, .4), 1.6);
    { const sh = [[84, 372], [104, 372], [106, 382], [103, 392], [86, 393], [82, 384]];
      form(sh, '#22201E', { L: .3, D: .5, rim: 1, occ: 2.6, gy: .8, fn: () => { lens([[84, 391], [95, 393.6], [104, 391]], 2.6, css('#3A2C24', .8), .2); blob(90, 378, 3.5, 1.6, css('#FFE6C4', .3), .6); } }); }
    // torso from behind: coat back with centre seam, a little of his left side, slight slump
    const tor = [[150, 78], [127, 84], [114, 98], [111, 128], [113, 170], [116, 214], [119, 248], [150, 260], [190, 256], [199, 226], [201, 170], [200, 124], [196, 98], [178, 84]];
    form(tor, coat, { L: .26, D: .4, rim: 2, occ: 8, top: 2.5, fn: () => { twill(tor);
      lens([[118, 96], [116, 160], [120, 250]], 9, css(SUN, .1), 4);
      line([[152, 84], [151, 150], [152, 214], [151, 256]], 1.1, css(SHV, .45), .3); lens([[150, 86], [149, 150], [150, 214], [149, 254]], 1.4, css(SUN, .14), .5);
      fold([[124, 92], [138, 100], [150, 102]], 2.4, .22); fold([[180, 92], [166, 100], [154, 102]], 2.4, .28, { l: .15 });
      fold([[126, 128], [140, 140], [150, 160]], 2.6, .22); fold([[188, 130], [170, 140], [154, 160]], 2.6, .25, { l: .15 });
      fold([[122, 214], [138, 230], [150, 240]], 2.6, .3); fold([[194, 214], [170, 230], [152, 240]], 2.6, .32, { l: .12 });
      line([[151, 214], [151, 256]], 1.4, css(SHV, .55), .4); lens([[124, 246], [150, 256], [192, 252]], 4, css(SHV, .45), 1.4);
      line([[114, 100], [126, 86]], .9, css(SUN, .4), .4); line([[196, 100], [180, 86]], .9, css(SHV, .4), .4);
    } });
    // the collar turned up at the back of the neck
    form([[132, 70], [150, 66], [170, 70], [180, 84], [150, 88], [122, 84]], mix(coat, SHV, .12), { L: .3, D: .35, rim: 1.4, occ: 3, gy: 1, fn: () => { line([[124, 83], [150, 86.5], [178, 83]], 1, css(SHV, .55), .3); line([[132, 71], [150, 67], [168, 71]], .8, css(SUN, .4), .3); } });
    // his left arm: upper arm hanging, forearm forward onto the thigh, hand over the knee
    const ua = [[124, 88], [110, 96], [104, 130], [102, 170], [104, 190], [122, 192], [124, 160], [126, 120]];
    form(ua, mix(coat, SUN, .03), { L: .3, D: .38, rim: 2, ra: .6, occ: 5, top: 2, fn: () => { twill(ua); fold([[106, 150], [118, 156]], 2, .3); fold([[105, 176], [114, 182], [122, 178]], 2.2, .35); } });
    const fa = [[104, 176], [124, 182], [118, 214], [100, 240], [86, 236], [96, 206]];
    form(fa, mix(coat, SHV, .05), { L: .25, D: .4, rim: 1.4, occ: 4, fn: () => { fold([[100, 204], [110, 210]], 1.8, .3); lens([[86, 234], [100, 240]], 2.4, css(SHV, .5), .5); } });
    fill([[85, 234], [99.5, 239], [98.5, 243], [84.5, 238]], css(mix(shirtC[v], SHV, .2)));
    hand(91, 239, .55, 1.02, false, mix(sk, SHV, .06));
    // the chair's back is between us and him: two posts, a curved top rail, a splat
    chairBack(k, { posts: [[[150, 271], [148, 142], 10, .15], [[203, 258], [205, 132], 9.5, .3]],
      rail: [[144, 140, 1], [176, 132], [209, 127, 1], [209, 138, 1], [176, 143], [144, 151, 1]],
      splat: [[166, 146, 1], [184, 142, 1], [181, 172], [185, 214], [183, 262, 1], [167, 266, 1], [167, 218], [170, 176]] });
    lens([[146, 154], [176, 146], [208, 140]], 4, css(SHV, .3), 1.6);
  };

  P.founder7 = (cv, v) => {
    const K = scaleK(), W = 300, H = 440; cv.width = Math.round(W * K); cv.height = Math.round(H * K);
    const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.setTransform(K, 0, 0, K, 0, 0);
    const k = kit(ctx, K, W, H), r = P.rng(300 + v);
    if (v === 0 || v === 2) stand(ctx, k, v); else if (v === 1) reader(ctx, k, v); else watcher(ctx, k, v);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    P.overpaint(ctx, cv.width, cv.height, { area: 60 * K * K, len: [2.5 * K, 6 * K], wid: [.7 * K, 1.5 * K], a: [.12, .26], ang: () => Math.PI / 2, angJ: .3, jit: 9 }, r);
    ctx.restore();
  };

  /* ---------- heads (90 x 110 plate; standing heads face us, seated ones match their bodies) ---------- */
  const bowler = (k, cx, top, w, o = {}) => {
    const { form, line, lens, blob, fill } = k, by = top + 27, hw = w / 2;
    const crown = [[cx - hw * .76, by + 1], [cx - hw * .8, by - 10], [cx - hw * .6, by - 21], [cx - hw * .28, by - 26.5], [cx, by - 27.3], [cx + hw * .3, by - 26.5], [cx + hw * .62, by - 21], [cx + hw * .8, by - 10], [cx + hw * .76, by + 1]];
    const brim = [[cx - hw - 2.5, by - 3], [cx - hw * .84, by + 2.2], [cx - hw * .42, by + 4.9], [cx, by + 5.5], [cx + hw * .42, by + 4.9], [cx + hw * .84, by + 2.2], [cx + hw + 2.5, by - 3], [cx + hw * .8, by + .4], [cx, by + 1.6], [cx - hw * .8, by + .4]];
    if (o.back) { form(brim, '#1C1D22', { L: .3, D: .4, rim: 1, occ: 3, gy: .2 }); }
    form(crown, '#26282E', { L: .35, D: .55, rim: 1.6, ra: .55, occ: 5, top: 1.4, m: .3, fn: () => { blob(cx - hw * .36, by - 19, 6, 3.4, css('#FFF0DA', .22), 1.4, -.6); lens([[cx - hw * .7, by - 12], [cx - hw * .45, by - 22], [cx - hw * .1, by - 26]], 1.4, css(SUN, .35), .4); } });
    fill([[cx - hw * .79, by - 5, 1], [cx + hw * .79, by - 5, 1], [cx + hw * .77, by + 1, 1], [cx - hw * .77, by + 1, 1]], '#121114');
    for (let x = cx - hw * .76; x < cx + hw * .76; x += .9) line([[x, by - 4.6], [x, by + .6]], .25, css('#FFF', .03));
    if (!o.back) { form(brim, '#1C1D22', { L: .3, D: .45, rim: 1, occ: 3, gy: .2, fn: () => lens([[cx - hw * .9, by + 2.4], [cx, by + 6], [cx + hw * .9, by + 2.4]], 1.2, css(SUN, .3), .3) }); }
    else line([[cx - hw * .82, by - 1.2], [cx, by + .3], [cx + hw * .82, by - 1.2]], .8, css(SUN, .25), .3);
    const bs = o.bow || -1; fill([[cx + bs * hw * .74, by - 5], [cx + bs * (hw * .74 + 4), by - 6.4], [cx + bs * (hw * .74 + 4.2), by - .4], [cx + bs * hw * .74, by - 1]], '#0E0D10');
  };
  const ear = (k, x, y, sk, flip) => { const d = flip ? -1 : 1; k.form([[x, y - 7], [x - 3.5 * d, y - 6], [x - 5 * d, y], [x - 4 * d, y + 6], [x - .5 * d, y + 8.5]], mix(sk, SHV, .08), { L: .3, D: .35, rim: .8, occ: 1.6, rb: .3 }); k.lens([[x - 1.5 * d, y - 4], [x - 3 * d, y], [x - 2 * d, y + 4]], 1.2, css(SHV, .35), .3); };
  const faceShape = [[45, 30], [59.5, 33.5], [66, 47], [65.5, 63], [61.5, 77], [53.5, 87.5], [45, 90.5], [36.5, 87.5], [28.5, 77], [24.5, 63], [24, 47], [30.5, 33.5]];
  const neckF = (k, sk, y0, y1) => { k.form([[37.5, y0], [52.5, y0], [53.5, y1 - 6], [54.5, y1 - 1], [45, y1 + 1.5], [35.5, y1 - 1], [36.5, y1 - 6]], mix(sk, SHV, .14), { L: .25, D: .42, rim: 1, occ: 3, gy: .1, fn: () => { k.lens([[36, y0 + 3], [45, y0 + 8], [54, y0 + 3]], 8, css(SHV, .35), 3); } }); };
  /* the apple floats in front of his face, as in Magritte's man in the bowler hat; one eye looks past it */
  const apple = (k, cx, cy, r) => {
    const { form, lens, line, blob } = k;
    blob(cx + 4, cy + 3, r, r * .95, css(SHV, .32), 3);
    const pts = [[cx, cy - r * .86], [cx + r * .5, cy - r], [cx + r * .92, cy - r * .62], [cx + r, cy], [cx + r * .84, cy + r * .62], [cx + r * .46, cy + r * .94], [cx, cy + r], [cx - r * .46, cy + r * .94], [cx - r * .84, cy + r * .62], [cx - r, cy], [cx - r * .92, cy - r * .62], [cx - r * .5, cy - r]];
    form(pts, '#7EA23A', { L: .42, D: .5, m: .4, rim: 1.4, ra: .6, occ: 5, gy: .6, fn: () => { blob(cx - r * .42, cy - r * .44, r * .3, r * .2, css('#FFFBE8', .55), 1.2, -.6); blob(cx - r * .5, cy - r * .5, r * .1, r * .07, css('#FFFFFF', .8), .3, -.6); blob(cx + r * .3, cy + r * .2, r * .5, r * .4, css('#A8582A', .2), 3); lens([[cx - r * .3, cy - r * .7], [cx, cy - r * .62], [cx + r * .3, cy - r * .7]], 2.2, css('#3E5A1A', .45), .8); for (let i = 0; i < 30; i++) { const a = i * 2.4, rr = r * (.2 + (i * .37 % 1) * .7); blob(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, .45, .45, css('#E8E8A0', .35)); } } });
    line([[cx, cy - r * .7], [cx + .6, cy - r * 1.05], [cx + 1.8, cy - r * 1.28]], 1.6, css('#4A3020'));
    form([[cx + 1.4, cy - r * 1.05, 1], [cx + 6, cy - r * 1.5], [cx + 12, cy - r * 1.55, 1], [cx + 8, cy - r * 1.08]], '#5E8A2E', { L: .4, D: .4, rim: .6, occ: 1.5, rb: .3, fn: () => line([[cx + 1.6, cy - r * 1.06], [cx + 11, cy - r * 1.52]], .5, css('#2E4A16', .7)) });
  };
  const dove = (k, cx, cy) => {
    const { form, lens, line, blob, fill } = k, wt = '#F4F0E8';
    blob(cx + 4, cy + 4, 16, 8, css(SHV, .3), 3);
    // far wing behind, raised
    form([[cx - 2, cy - 2], [cx - 9, cy - 14], [cx - 13, cy - 26], [cx - 6, cy - 22], [cx + 2, cy - 12], [cx + 4, cy - 3]], mix(wt, SHV, .18), { L: .2, D: .3, rim: .6, occ: 2, rb: .3, fn: () => { for (let i = 0; i < 4; i++) line([[cx - 10 + i * 3, cy - 22 + i * 3], [cx - 2 + i * 2, cy - 6]], .5, css(SHV, .25)); } });
    // tail
    form([[cx + 12, cy - 1], [cx + 23, cy - 4, 1], [cx + 24, cy + 4, 1], [cx + 12, cy + 4]], mix(wt, SHV, .1), { L: .2, D: .3, rim: .5, occ: 2, rb: .3, fn: () => { line([[cx + 13, cy + 1], [cx + 23.5, cy]], .5, css(SHV, .3)); line([[cx + 13, cy + 2.5], [cx + 23.5, cy + 3]], .4, css(SHV, .25)); } });
    // body and head
    form([[cx - 13, cy - 3], [cx - 6, cy - 6], [cx + 6, cy - 5], [cx + 14, cy - 1], [cx + 10, cy + 5], [cx - 2, cy + 7], [cx - 10, cy + 4]], wt, { L: .3, D: .28, rim: 1, occ: 4, gy: .8, fn: () => lens([[cx - 8, cy + 5], [cx + 2, cy + 6.5], [cx + 10, cy + 4]], 2, css(SHV, .2), 1) });
    form([[cx - 17, cy - 6], [cx - 14, cy - 10], [cx - 9, cy - 10], [cx - 7, cy - 5], [cx - 10, cy - 1], [cx - 15, cy - 2]], wt, { L: .35, D: .25, rim: .8, occ: 2, rb: .3 });
    fill([[cx - 17, cy - 7.4], [cx - 21.5, cy - 6.2, 1], [cx - 17, cy - 5]], '#D88A6A'); blob(cx - 13.2, cy - 7, .62, .62, '#1A1414'); blob(cx - 13.4, cy - 7.2, .2, .2, 'rgba(255,255,255,.8)');
    // near wing raised in front, feathers fanned
    const wg = [[cx - 4, cy - 3], [cx + 1, cy - 16], [cx + 3, cy - 30, 1], [cx + 9, cy - 26], [cx + 13, cy - 18], [cx + 12, cy - 8], [cx + 6, cy - 2]];
    form(wg, wt, { L: .4, D: .3, rim: 1.2, ra: .6, occ: 3, rb: .4, gy: .3, fn: () => { for (let i = 0; i < 5; i++) { const a = [cx + 2 + i * 2.3, cy - 28 + i * 4.4], b = [cx + 1 + i * .8, cy - 6]; line([a, b], .5, css(SHV, .22)); } lens([[cx - 2, cy - 6], [cx + 6, cy - 8], [cx + 12, cy - 7]], 2, css(SHV, .18), .8); } });
  };
  P.head7 = (cv, v) => {
    const K = scaleK(), W = 90, H = 110; cv.width = Math.round(W * K); cv.height = Math.round(H * K);
    const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.setTransform(K, 0, 0, K, 0, 0);
    const k = kit(ctx, K, W, H), r = P.rng(400 + v), sk = C(skinC[v]), { form, lens, line, blob, fill, inside } = k;
    ctx.translate(45, 100); ctx.scale(1.07, 1.07); ctx.translate(-45, -100);
    if (v === 0 || v === 2) {
      neckF(k, sk, 80, 99.5);
      ear(k, 25, 62, sk, false); ear(k, 65, 62, sk, true);
      form(faceShape, sk, { L: .28, D: .4, rim: 1.4, ra: .5, occ: 6, gy: .2, fn: () => {
        lens([[30, 80], [45, 89], [60, 80]], 6, css(SHV, .25), 2.5); blob(56, 64, 6, 10, css(SHV, .12), 3);
        if (v === 0) { lens([[29, 50], [34, 48.6], [39, 49.6]], 1.6, css('#3A2A22', .85), .3); fill([[29.5, 55.4], [32.5, 53.8], [36.5, 54.6], [38, 56], [34, 57.2], [30.5, 56.8]], css('#F2EBE0')); blob(34, 55.6, 1.6, 1.6, '#3A2A22'); blob(33.6, 55.1, .5, .5, 'rgba(255,255,255,.85)'); line([[29.5, 55.2], [33, 53.6], [37.5, 54.8]], .7, css('#3A2A22', .8)); lens([[28, 41], [45, 43], [62, 41]], 6, css(SHV, .32), 2.4); }
      } });
      if (v === 0) {
        // short dark hair at the temples under the brim
        [[[24.5, 41], [29, 39.5], [28.4, 49], [26, 54], [24.2, 48]], [[65.5, 41], [61, 39.5], [61.6, 49], [64, 54], [65.8, 48]]].forEach((h, i) => k.form(h, '#1E1A18', { L: .2, D: .4, rim: i ? 0 : .6, occ: 1.5, rb: .3 }));
        apple(k, 47, 65.5, 17); bowler(k, 45, 13, 46);
      } else {
        // side-parted dark hair, and a dove in front of the face
        const hair = [[23.5, 54], [22.5, 40], [27, 27], [37, 20.5], [50, 19.5], [61, 23], [67, 33], [67.5, 52], [64, 43], [59, 33], [48, 30.5], [38, 31.5], [30, 38], [27, 52]];
        form(hair, '#2A2420', { L: .3, D: .45, rim: 1.2, occ: 3, top: 1.2, fn: () => { for (let i = 0; i < 16; i++) { const x = 28 + i * 2.4; line([[37, 22 + (i % 3)], [x, 30 + Math.abs(x - 40) * .4]], .45, css(i % 2 ? '#6A5A4E' : '#120E0C', .4)); } lens([[30, 28], [40, 22], [52, 22]], 2.2, css('#FFE8CC', .3), .8); line([[36, 21], [34.5, 32]], .6, css('#0E0A08', .7)); } });
        ctx.save(); ctx.translate(46, 66); ctx.scale(1.38, 1.38); ctx.translate(-46, -66); dove(k, 46, 66); ctx.restore();
      }
    } else if (v === 1) {
      // three-quarter left; the face is behind his paper, so the back of the head, his left ear and the nape show past its edge
      form([[50, 82], [61, 82], [62, 96], [62.5, 108], [44, 109], [44.5, 96]], mix(sk, SHV, .2), { L: .1, D: .4, rim: 0, occ: 3 });
      const sh = [[40, 30], [56, 31], [67, 42], [69, 58], [66, 74], [59, 86], [46, 90], [34, 86], [26, 72], [24, 54], [28, 38]];
      form(sh, sk, { L: .25, D: .42, rim: 1.2, occ: 6, gy: .3, fn: () => lens([[46, 86], [56, 84], [64, 76]], 6, css(SHV, .25), 2.5) });
      const hair = [[30, 40], [40, 32], [56, 32], [66, 42], [69, 58], [66, 74], [61, 82], [57, 74], [55, 60], [47, 50], [36, 46]];
      form(hair, '#3A2A1E', { L: .3, D: .45, rim: 1, occ: 3, fn: () => { for (let i = 0; i < 14; i++) line([[40 + i * 2, 34 + i * .4], [44 + i * 1.6, 60 + i * 1.2]], .45, css(i % 2 ? '#7A5A40' : '#1A120C', .35)); } });
      ear(k, 52, 63, sk, true);
      bowler(k, 47, 13, 46, { bow: 1 });
    } else {
      // from behind and to his left: back of the head, the left ear, grey hair, bowler
      form([[37, 80], [53, 80], [54, 108], [36, 108]], mix(sk, SHV, .25), { L: .15, D: .4, rim: .8, occ: 3, fn: () => lens([[38, 84], [45, 92], [52, 84]], 7, css(SHV, .35), 3) });
      const sh = [[45, 30], [62, 36], [68, 54], [66, 74], [58, 88], [45, 93], [32, 88], [24, 74], [22, 54], [28, 36]];
      form(sh, sk, { L: .25, D: .42, rim: 1.2, occ: 5 });
      ear(k, 25, 61, sk, false);
      // short grey hair cropped above the nape, painted as small tufts; the nape's skin shows below the hairline
      lens([[33, 86], [45, 91], [57, 86]], 5, css(SHV, .25), 1.5);
      const hair = [[26, 40], [45, 34], [64, 40], [67, 56], [65, 70], [60, 79], [52, 81], [45, 79.5], [38, 81], [30, 79], [26, 70], [24, 54]];
      form(hair, '#8A8A88', { L: .35, D: .45, rim: 1.4, ra: .5, occ: 4, fn: () => {
        for (let i = 0; i < 150; i++) { const x = 25 + r() * 42, y = 40 + r() * 40, a = Math.PI / 2 + (x - 45) * .025 + (r() - .5) * .9, l = 2 + r() * 2.6;
          line([[x, y], [x + Math.cos(a) * l * .5 + (r() - .5), y + Math.sin(a) * l * .5], [x + Math.cos(a) * l, y + Math.sin(a) * l]], .45 + r() * .3, css(r() < .5 ? '#DEDCD6' : '#4E4E4C', .28 + r() * .2)); }
        lens([[30, 78], [45, 80], [60, 78]], 3, css(SHV, .3), 1); } });
      line([[30, 79], [38, 81], [45, 79.5], [52, 81], [60, 79]], .6, css('#5A5A58', .5), .3);
      bowler(k, 45, 13, 46, { back: 1 });
    }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); P.overpaint(ctx, cv.width, cv.height, { area: 40 * K * K, len: [2 * K, 4.5 * K], wid: [.6 * K, 1.2 * K], a: [.1, .22], ang: () => Math.PI / 2, angJ: .4, jit: 8 }, r); ctx.restore();
  };

})();

export {};
