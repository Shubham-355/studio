"use client";

import { useEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import Copy, { type Layout } from "./Copy";
import Stage from "./Stage";
import { HomeEngine, NAMES, NOTES, SPACER_VH, isNarrow } from "./engine";
import s from "./home.module.css";

type State = { loader: boolean; sound: boolean; menu: boolean; world: number; notes: boolean };
type Target = "home" | "companies" | "how" | "contact";

const NARROW: Layout = { gx: "16px", wQ: "100%", tA: "84px", wA: "100%", wB: "100%", heroB: "104px", t1: "84px", b1: "auto", w1: "100%", w1H: "100%", w2: "100%", mL: "20px", mR: "20px", mT: "auto", mB: "92px", tBeach: "84px", linkB: "20px", tRoom: "84px", wRoom: "100%", wC: "100%", tagT: "18px", tagW: "104px", tQuote: "150px", bContact: "92px", tFoot: "30vh", refl: "22vw" };
const WIDE: Layout = { gx: "clamp(28px,4.44vw,64px)", wQ: "min(66vw,1080px)", tA: "max(15vh,112px)", wA: "min(38vw,600px)", wB: "min(38vw,600px)", heroB: "clamp(56px,10vh,120px)", t1: "max(15vh,112px)", b1: "auto", w1: "min(38vw,600px)", w1H: "min(46vw,680px)", w2: "min(44vw,660px)", mL: "0px", mR: "auto", mT: "0px", mB: "auto", tBeach: "max(15vh,112px)", linkB: "20px", tRoom: "max(15vh,112px)", wRoom: "min(38vw,600px)", wC: "min(40vw,620px)", tagT: "clamp(19px,1.35vw,24px)", tagW: "clamp(104px,10.8vw,168px)", tQuote: "max(34vh,260px)", bContact: "clamp(56px,12vh,130px)", tFoot: "46vh", refl: "12vw" };

const onResize = (cb: () => void) => {
  addEventListener("resize", cb);
  return () => removeEventListener("resize", cb);
};
// Server render assumes a desktop viewport; the client corrects it on hydration.
const useViewportWidth = () => useSyncExternalStore(onResize, () => innerWidth, () => 1440);
const useNarrow = () => useSyncExternalStore(onResize, () => isNarrow(), () => false);

/* a muted speaker while sound is off; it crossfades into five bars moving as a slow wave when sound is on */
function SoundIcon() {
  return (
    <span className={s.waveIcon}>
      <svg data-spkx width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={s.spkx}>
        <path d="M2.5 6h2.5l3.75-3v10L5 10H2.5z" />
        <path d="M12.5 6l4 4" />
        <path d="M16.5 6l-4 4" />
      </svg>
      <span data-wavebox aria-hidden className={s.waveBox}>
        {[0, 1, 2, 3, 4].map((k) => <span key={k} data-wave className={s.wave} />)}
      </span>
    </span>
  );
}

export default function Homepage({ studioName, motion = true, notes = false }: { studioName: string; motion?: boolean; notes?: boolean }) {
  const [state, setStateRaw] = useState<State>({ loader: true, sound: false, menu: false, world: 0, notes });
  const [, forceUpdate] = useReducer((x: number) => x + 1, 0);
  const vw = useViewportWidth();
  const narrow = useNarrow();
  const stateRef = useRef(state);
  const engineRef = useRef<HomeEngine | null>(null);

  // The engine reads and writes state synchronously, like a class component would.
  const host = useMemo(
    () => ({
      props: { motion, notes },
      getState: () => ({ ...stateRef.current, narrow: isNarrow() }),
      setState: (patch: Partial<State>, cb?: () => void) => {
        stateRef.current = { ...stateRef.current, ...patch };
        setStateRaw(stateRef.current);
        cb?.();
      },
      forceUpdate,
    }),
    [motion, notes],
  );

  useEffect(() => {
    const engine = new HomeEngine(host);
    engineRef.current = engine;
    engine.start();
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [host]);

  useEffect(() => {
    engineRef.current?.narrowChanged();
  }, [narrow]);

  const [copied, setCopied] = useState<false | "ok" | "failed">(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(copyTimer.current), []);
  // no public address yet: while this is empty every mailto, the copy button and the printed address stay hidden
  const email = "";
  // says "copied" only once the clipboard has it; if the browser refuses, the button shows the address to copy by hand
  const copyEmail = () => {
    const done = (r: "ok" | "failed") => {
      setCopied(r);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), r === "ok" ? 2400 : 6000);
    };
    // older browsers and pages without clipboard access can still copy through a selected, off-screen field
    const legacy = () => {
      const f = document.createElement("textarea");
      f.value = email; f.setAttribute("readonly", ""); f.style.cssText = "position:fixed;left:-9999px;opacity:0";
      document.body.appendChild(f); f.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch {}
      f.remove();
      done(ok ? "ok" : "failed");
    };
    if (!navigator.clipboard) return legacy();
    navigator.clipboard.writeText(email).then(() => done("ok"), legacy);
  };

  const go = (to: Target, e?: MouseEvent) => engineRef.current?.go(to, e);
  const founder = (i: number, on: boolean) => engineRef.current?.founderHover(i, on);
  const card = (on: boolean) => engineRef.current?.cardHover(on);
  const toggleSound = () => engineRef.current?.toggleSound();
  const toggleMenu = () => host.setState({ menu: !stateRef.current.menu });

  // Copy that is off stage is visibility:hidden, so the browser's Tab skips it. Tab is walked here instead:
  // the next stop's moment (data-at, or the middle of its block's data-a..data-b) is brought on stage, then it takes focus.
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let pending = 0;
    const stops = () =>
      [...root.querySelectorAll<HTMLElement>("a[href],button,[tabindex]")].filter(
        (el) => el.tabIndex >= 0 && !el.closest('[aria-hidden="true"]') && !el.closest("[data-menu]"),
      );
    const momentOf = (el: HTMLElement) => {
      const at = el.closest<HTMLElement>("[data-at]");
      if (at) return parseFloat(at.dataset.at!);
      const blk = el.closest<HTMLElement>("[data-a]");
      if (!blk) return null;
      const a = Math.max(0, parseFloat(blk.dataset.a!)), b = Math.min(parseFloat(blk.dataset.b!), a + 1);
      return (a + b) / 2;
    };
    const shown = (el: HTMLElement) => {
      const blk = el.closest<HTMLElement>("[data-copy]") ?? el;
      return getComputedStyle(el).visibility === "visible" && parseFloat(getComputedStyle(blk).opacity) > 0.9;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || e.altKey || e.ctrlKey || e.metaKey || stateRef.current.menu) return;
      const list = stops(), i = list.indexOf(document.activeElement as HTMLElement);
      const next = list[i < 0 ? (e.shiftKey ? list.length - 1 : 0) : i + (e.shiftKey ? -1 : 1)];
      if (!next) return;
      e.preventDefault();
      cancelAnimationFrame(pending);
      const t = momentOf(next);
      if (t == null || shown(next)) { next.focus({ preventScroll: true }); return; }
      engineRef.current?.jumpTo(t);
      const t0 = performance.now();
      const wait = () => {
        if (shown(next) || performance.now() - t0 > 2500) next.focus({ preventScroll: true });
        else pending = requestAnimationFrame(wait);
      };
      pending = requestAnimationFrame(wait);
    };
    addEventListener("keydown", onKey, true);
    return () => { removeEventListener("keydown", onKey, true); cancelAnimationFrame(pending); };
  }, []);

  // The phone menu: Escape closes it, focus moves into it and stays there, the page behind holds still, and focus returns to the button.
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!state.menu) return;
    const box = menuRef.current;
    box?.querySelector<HTMLElement>("a,button")?.focus();
    const html = document.documentElement, prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { host.setState({ menu: false }); return; }
      if (e.key !== "Tab" || !box) return;
      const els = [...box.querySelectorAll<HTMLElement>("a,button")], k = els.indexOf(document.activeElement as HTMLElement);
      const to = els[(k + (e.shiftKey ? -1 : 1) + els.length) % els.length];
      e.preventDefault(); to?.focus();
    };
    addEventListener("keydown", onKey);
    const burger = burgerRef.current;
    return () => { removeEventListener("keydown", onKey); html.style.overflow = prev; burger?.focus({ preventScroll: true }); };
  }, [state.menu, host]);

  const { loader, sound, menu, world } = state;
  const L = narrow ? NARROW : WIDE;

  return (
    <div ref={rootRef} data-root className={s.root}>
      <div data-grain className={s.grain} />

      {loader && (
        <div data-loader className={s.loader}>
          {(["l", "r"] as const).map((h) => (
            <div key={h} data-lhalf={h} className={s.loaderHalf}>
              <div className={s.loaderMark}>
                <div data-lword className={s.loaderWord}>{studioName}</div>
                {/* fills as the first scene's plates actually finish painting */}
                <div aria-hidden className={s.loaderBar}><span className={s.loaderFill} /></div>
              </div>
              <div data-lrim className={s.loaderRim} />
            </div>
          ))}
        </div>
      )}

      <nav data-nav className={s.nav}>
        {narrow ? (
          <div className={s.navBarNarrow}>
            <a href="#top" onClick={(e) => go("home", e)} className={s.brandNarrow}>{studioName}</a>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flex: "none" }}>
              <button onClick={toggleSound} aria-label="Sound" aria-pressed={sound} title={sound ? "Sound on" : "Sound off"} className={s.roundBtn}><SoundIcon /></button>
              <button ref={burgerRef} onClick={toggleMenu} aria-label="Menu" aria-expanded={menu} aria-controls="site-menu" className={s.roundBtn}>
                <span className={s.burgerLine} />
                <span className={s.burgerLine} />
              </button>
            </div>
          </div>
        ) : (
          <div className={s.navBar}>
            <a href="#top" onClick={(e) => go("home", e)} className={`${s.brand} ${s.focusRing}`}>{studioName}</a>
            <div className={s.navRight}>
              {/* the links and sound button step aside when the call to action slides in */}
              <div data-navlinks className={s.navSlide}>
                <div className={s.navLinks}>
                  <a href="#companies" onClick={(e) => go("companies", e)} className={`${s.navLink} ${s.focusRing}`}>Companies</a>
                  <a href="#how-we-build" onClick={(e) => go("how", e)} className={`${s.navLink} ${s.focusRing}`}>How we build</a>
                  <a href="#studio" className={`${s.navLink} ${s.focusRing}`}>Studio</a>
                  <button onClick={toggleSound} aria-label="Sound" aria-pressed={sound} title={sound ? "Sound on" : "Sound off"} className={s.waveBtn}>
                    <SoundIcon />
                  </button>
                </div>
              </div>
              <a href="#start" onClick={(e) => go("contact", e)} data-magnet data-navcta tabIndex={-1} aria-hidden="true" className={`${s.pill} ${s.pillSm} ${s.navCta}`}>Tell us your idea</a>
            </div>
          </div>
        )}
      </nav>

      {menu && narrow && (
        <div ref={menuRef} id="site-menu" data-menu role="dialog" aria-modal="true" aria-label="Menu" className={s.menu}>
          <a href="#top" onClick={(e) => go("home", e)} className={`${s.brandNarrow} ${s.menuBrand}`}>{studioName}</a>
          <button onClick={toggleMenu} aria-label="Close menu" className={s.menuClose}>×</button>
          <a href="#companies" onClick={(e) => go("companies", e)} className={s.menuLink}>Companies</a>
          <a href="#how-we-build" onClick={(e) => go("how", e)} className={s.menuLink}>How we build</a>
          <a href="#studio" className={s.menuLink}>Studio</a>
          <a href="#start" onClick={(e) => go("contact", e)} className={`${s.pill} ${s.pillMd} ${s.menuCta}`}>Tell us your idea</a>
          {email && <a href={`mailto:${email}`} className={s.menuMail}>{email}</a>}
        </div>
      )}

      {narrow && (
        <div className={s.progress}>
          <div data-mprog className={s.progressFill} />
        </div>
      )}

      <Stage studioName={studioName} narrow={narrow} reflSize={L.refl} tagW={L.tagW} tagT={L.tagT} tagNote={vw >= 1200} onFounder={founder} />
      <Copy studioName={studioName} heroRow={vw >= 900 && !narrow} L={L} email={email} copied={copied} go={go} onFounder={founder} onCard={card} onCopy={copyEmail} />

      <div data-spacer style={{ height: `${SPACER_VH}vh` }} />

      {state.notes && (
        <div className={s.notes}>
          <b>MOTION · World {world + 1} · {NAMES[world]}</b>
          <br />
          {NOTES[world]}
        </div>
      )}
    </div>
  );
}
