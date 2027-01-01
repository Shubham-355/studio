/* eslint-disable @typescript-eslint/no-explicit-any */

declare global {
  interface Window {
    Painter?: any;
    Scene3D?: any;
  }
}

let loading: Promise<void> | null = null;

// The plates extend window.Painter in order, so they have to load sequentially.
export function loadPainter(): Promise<void> {
  if (!loading) {
    loading = (async () => {
      await import("./painter.js");
      await import("./worlds.js");
      await import("./worlds5.js");
      await import("./worlds6.js");
      await import("./eye6.js");
      await import("./eye12.js");
      await import("./blink14.js"); // main thread only: the lid is drawn live
      await import("./worlds7.js");
      await import("./figures7.js");
      await import("./worlds8.js");
      await import("./worlds9.js");
      await import("./clouds10.js");
      await import("./paint17.js");
      await import("./sound18.js"); // main thread only: the scroll-driven sound design
      await import("./glove3.js");
      await import("./scene3d.js");
      await import("./ground19.js"); // main thread only: the live beach ground
    })();
  }
  return loading;
}
