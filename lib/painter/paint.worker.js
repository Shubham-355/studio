/* Paints the heavy plates off the main thread. The painters are plain canvas code; here they draw into
   OffscreenCanvases and the finished bitmap is handed back to the page, so scrolling never waits on them. */
self.window = self;
/* after the opening, plates are painted on CPU-backed canvases: the painters read pixels back often, and on a GPU-backed
   canvas each read waits on the GPU the page is drawing with, which stalled the page's own frames for up to a second.
   The opening's plates stay on the GPU, which paints them about twice as fast while the loader is waiting on them. */
let cpu = false;
const soft = (oc) => { const get = oc.getContext.bind(oc); oc.getContext = (t, o) => get(t, t === "2d" && cpu ? { ...o, willReadFrequently: true } : o); return oc; };
self.document = { createElement: () => soft(new OffscreenCanvas(2, 2)) };

// A worker can't see the page's fonts, so the serif the plates letter with (worlds5 thought numbers) is loaded here under its plain name.
const serif = (async () => {
  try {
    self.fonts.add(await new FontFace("Instrument Serif", "url(/fonts/instrument-serif-latin-400-italic.woff2)", { style: "italic" }).load());
  } catch {}
})();

const ready = (async () => {
  await serif;
  await import("./painter.js");
  await import("./worlds.js");
  await import("./worlds5.js");
  await import("./worlds6.js");
  await import("./eye6.js");
  await import("./eye12.js");
  await import("./worlds7.js");
  await import("./figures7.js");
  await import("./worlds8.js");
  await import("./worlds9.js");
  await import("./clouds10.js");
  await import("./paint17.js");
  // worlds5/6/8/9, eye12, clouds10 and paint17 attach themselves after polling for their dependencies.
  for (let i = 0; i < 200 && !(self.Painter && self.Painter.cloud10 && self.Painter.eye12 && self.Painter.paint16 && self.Painter.room17); i++) await new Promise((r) => setTimeout(r, 10));
})();

// A stand-in for the <canvas> element: the painters read its laid-out size and may set its CSS size.
function surface(cw, ch) {
  const oc = soft(new OffscreenCanvas(Math.max(2, Math.round(cw)), Math.max(2, Math.round(ch))));
  const style = {};
  const cv = {
    oc, style, dataset: {}, offsetWidth: cw, offsetHeight: ch,
    get width() { return oc.width; }, set width(v) { oc.width = v; },
    get height() { return oc.height; }, set height(v) { oc.height = v; },
    getContext: (t, o) => oc.getContext(t, o),
    getBoundingClientRect: () => ({ width: cw, height: ch, left: 0, top: 0, right: cw, bottom: ch }),
  };
  return cv;
}

// Arguments that are not plain data are rebuilt here from what they were made of.
function resolve(a, env) {
  if (a && typeof a === "object") {
    if (a.$beach) return self.Painter.beach6cfg(a.$beach[0], a.$beach[1], a.$beach[2]);
    if (a.$eye) return self.Painter.eyeGeom(a.$eye[0], a.$eye[1]);
  }
  return a;
}

self.onmessage = async (e) => {
  const { id, fn, args, cw, ch, dpr, keep, soft: onCpu } = e.data;
  try {
    await ready;
    self.devicePixelRatio = dpr;
    cpu = !!onCpu;
    const cv = surface(cw, ch);
    self.Painter[fn](cv, ...args.map((a) => resolve(a)));
    if (!keep) {
      const bitmap = cv.oc.transferToImageBitmap();
      self.postMessage({ id, bitmap, style: cv.style }, [bitmap]);
      return;
    }
    // Send the plate first, then encode a lossless copy for the page to keep, so a returning visitor skips the painting.
    const bitmap = await createImageBitmap(cv.oc);
    self.postMessage({ id, bitmap, style: cv.style }, [bitmap]);
    const blob = await cv.oc.convertToBlob({ type: "image/png" });
    self.postMessage({ id, kept: blob });
  } catch (err) {
    self.postMessage({ id, error: String((err && err.message) || err) });
  }
};
