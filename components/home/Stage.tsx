import type { CSSProperties } from "react";
import { COMPANIES, KEEP, THOUGHTS, type Keep } from "./content";
import s from "./home.module.css";

type Props = {
  studioName: string;
  narrow: boolean;
  reflSize: string;
  tagW: string;
  tagT: string;
  // below ~1200px the six tags are too narrow for their one-line notes, so only the titles show
  tagNote: boolean;
  onFounder: (i: number, on: boolean) => void;
};

/* the six things the founder keeps, drawn as small painted objects (SVG, warm side light from the upper left) */
function KeepObject({ kind }: { kind: Keep["kind"] }) {
  const shadow = { filter: "drop-shadow(5px 8px 7px rgba(40,24,16,.42))" };
  switch (kind) {
    case "book":
      return (
        <svg width="74" height="92" viewBox="0 0 74 92" style={shadow} aria-hidden>
          <path d="M14 8 L66 4 L68 82 L16 88 Z" fill="#F3EBDA" />
          <path d="M16 86 L66 80 L66 83 L16 89 Z" fill="#D8CBB2" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M17 ${84.6 - i * 0.9} L66 ${79 - i * 0.9}`} stroke="#CDBFA4" strokeWidth=".5" />)}
          <path d="M8 10 L58 6 L60 84 L10 90 Z" fill="#2F6F7A" />
          <path d="M8 10 L16 9.4 L18 89 L10 90 Z" fill="#123A40" />
          <path d="M12 9.6 L13.5 89.6" stroke="#5E9C8E" strokeWidth="1" opacity=".6" />
          <path d="M22 26 L50 24 M22 30 L44 28.6" stroke="#E8C77A" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="36" cy="52" r="7" fill="none" stroke="#E8C77A" strokeWidth="1.4" />
          <path d="M8 10 L58 6" stroke="#5E9C8E" strokeWidth="1" />
          <path d="M44 6.8 L44 0 L48 3 L52 0 L52 6.4" fill="#A8242A" />
        </svg>
      );
    case "box":
      return (
        <svg width="96" height="76" viewBox="0 0 96 76" style={shadow} aria-hidden>
          <path d="M6 22 L66 22 L66 74 L6 74 Z" fill="#9C5A3E" />
          <path d="M66 22 L90 12 L90 62 L66 74 Z" fill="#7A4430" />
          <path d="M6 22 L30 12 L90 12 L66 22 Z" fill="#C98E4E" />
          <path d="M33 22 L57 12 L60 12 L36 22 Z" fill="#E7C08A" />
          <path d="M34 22 L36 22 L36 74 L34 74 Z" fill="#B8814E" />
          {[0, 1, 2].map((i) => <rect key={i} x={12 + i * 6} y={56 - i * 9} width="44" height="7" rx="1" fill={["#F4EDDD", "#E8DCC4", "#F7F1E5"][i]} opacity=".92" transform={`rotate(${[-2, 1.5, -1][i]} 34 ${60 - i * 9})`} />)}
          <rect x="16" y="32" width="18" height="10" rx="1.5" fill="#F4EDDD" />
          <path d="M19 35 L31 35 M19 38 L27 38" stroke="#A8242A" strokeWidth="1.2" />
        </svg>
      );
    case "screen":
      return (
        <svg width="104" height="84" viewBox="0 0 104 84" style={{ filter: "drop-shadow(0 0 12px rgba(243,230,200,.55)) drop-shadow(5px 8px 7px rgba(40,24,16,.4))" }} aria-hidden>
          <rect x="10" y="4" width="84" height="56" rx="4" fill="#1B1D24" />
          <rect x="15" y="9" width="74" height="46" rx="1.5" fill="#FBF6EA" />
          <rect x="15" y="9" width="74" height="7" fill="#EFE5D2" />
          <circle cx="20" cy="12.5" r="1.4" fill="#A8242A" /><circle cx="25" cy="12.5" r="1.4" fill="#C98E4E" /><circle cx="30" cy="12.5" r="1.4" fill="#5E9C8E" />
          <rect x="21" y="21" width="26" height="4" rx="1" fill="#A8242A" />
          <rect x="21" y="29" width="40" height="2.4" rx="1" fill="#C9BCA8" /><rect x="21" y="34" width="32" height="2.4" rx="1" fill="#C9BCA8" />
          <path d="M60 50 L66 42 L72 46 L80 34 L84 38" fill="none" stroke="#2F6F7A" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="21" y="42" width="18" height="7" rx="3.5" fill="#2F6F7A" />
          <path d="M4 62 L100 62 L96 70 L8 70 Z" fill="#2A2C33" />
          <path d="M44 62 L60 62 L58 64.5 L46 64.5 Z" fill="#14161B" />
          <path d="M8 70 L96 70" stroke="#14161B" strokeWidth="1" />
        </svg>
      );
    case "scroll":
      return (
        <svg width="110" height="46" viewBox="0 0 110 46" style={shadow} aria-hidden>
          <rect x="14" y="10" width="82" height="28" rx="2" fill="#F1E7D3" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M24 ${17 + i * 5} L${40 + ((i * 17) % 30)} ${17 + i * 5}`} stroke={i % 2 ? "#5E9C8E" : "#7A5A44"} strokeWidth="1.6" strokeLinecap="round" />)}
          {[0, 1, 2].map((i) => <path key={i} d={`M${46 + ((i * 11) % 14)} ${22 + i * 5} L${76 - i * 4} ${22 + i * 5}`} stroke="#A8242A" strokeWidth="1.4" strokeLinecap="round" opacity=".8" />)}
          <rect x="4" y="4" width="14" height="40" rx="7" fill="#E5D6B8" /><ellipse cx="11" cy="24" rx="4" ry="18" fill="#D2C09C" />
          <rect x="92" y="4" width="14" height="40" rx="7" fill="#E5D6B8" /><ellipse cx="99" cy="24" rx="4" ry="18" fill="#C9B590" />
          <path d="M11 2 L11 6 M11 42 L11 46 M99 2 L99 6 M99 42 L99 46" stroke="#5A3A26" strokeWidth="3" strokeLinecap="round" />
          <path d="M48 38 L54 46 L58 38" fill="#A8242A" />
        </svg>
      );
    case "dome":
      return (
        <svg width="84" height="100" viewBox="0 0 84 100" aria-hidden>
          <ellipse cx="42" cy="92" rx="38" ry="6" fill="rgba(40,24,16,.3)" />
          <rect x="4" y="84" width="76" height="9" rx="2" fill="#6E4B34" /><rect x="4" y="84" width="76" height="2.5" rx="1" fill="#8A6040" />
          <path d="M8 84 L8 40 A34 34 0 0 1 76 40 L76 84 Z" fill="rgba(214,230,238,.22)" />
          <g>
            <circle cx="30" cy="62" r="11" fill="#F6F1E7" /><circle cx="44" cy="56" r="14" fill="#FBF8F2" /><circle cx="56" cy="64" r="10" fill="#F1E3D3" /><rect x="22" y="62" width="44" height="12" rx="6" fill="#F6F1E7" />
            <path d="M24 74 L64 74" stroke="#D9C7B4" strokeWidth="2" strokeLinecap="round" />
            {[0, 1, 2].map((i) => <path key={i} d={`M${32 + i * 10} 78 l-2 6`} stroke="#8FB0D8" strokeWidth="1.4" strokeLinecap="round" />)}
          </g>
          <path d="M8 84 L8 40 A34 34 0 0 1 76 40 L76 84" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="1.5" />
          <path d="M16 44 A26 26 0 0 1 34 14" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="42" cy="5" r="3.5" fill="#C9973A" />
        </svg>
      );
    case "pawns":
      return (
        <svg width="80" height="60" viewBox="0 0 80 60" style={shadow} aria-hidden>
          <defs>
            <linearGradient id="kpw" x1="0" x2="1"><stop offset="0" stopColor="#B8A88E" /><stop offset=".45" stopColor="#F4EDDD" /><stop offset="1" stopColor="#A8977C" /></linearGradient>
          </defs>
          {[[14, 1], [40, 1.2], [64, 1]].map(([x, k], i) => (
            <g key={i} transform={`translate(${x} ${58 - 46 * k}) scale(${k})`}>
              <path d="M-10 46 L10 46 L9 42 L5 40 L6 37 L3 35 L2.2 22 L5 20 L5 18 L-5 18 L-5 20 L-2.2 22 L-3 35 L-6 37 L-5 40 L-9 42 Z" fill="url(#kpw)" />
              <circle cx="0" cy="11" r="7" fill="url(#kpw)" />
              <path d="M-10 46 L10 46" stroke="#8E7C63" strokeWidth="1" />
            </g>
          ))}
        </svg>
      );
  }
}

const plate = (st: CSSProperties = {}): CSSProperties => ({ position: "absolute", ...st });
// The beach and the board share one warm grade so they sit in the same sunset as the apple.
const WARM = "sepia(.28) saturate(1.06) hue-rotate(-9deg) brightness(1.02)";

export default function Stage({ studioName, narrow, reflSize, tagW, tagT, tagNote, onFounder }: Props) {
  return (
    <div data-stage className={s.stage}>
      {/* 1 · sky with an eye */}
      <div data-world="1" className={s.world} style={{ inset: "0 0 -60px 0", zIndex: 2, background: "#0E1014", visibility: "visible", overflow: "hidden", WebkitMaskImage: "linear-gradient(180deg,#000 calc(100% - 52px),transparent)", maskImage: "linear-gradient(180deg,#000 calc(100% - 52px),transparent)" }}>
        <div data-face className={s.abs} style={{ willChange: "transform" }}>
          <div data-eyeball className={s.abs}>
            <canvas data-paint="eyeball" aria-hidden className={s.abs} />
            <canvas data-paint="iris" data-iris aria-hidden className={s.abs} />
            <div data-pupil style={{ position: "absolute", borderRadius: "50%", background: "radial-gradient(circle,#000 0%,#000 84%,rgba(0,0,0,.82) 91%,rgba(0,0,0,.3) 96%,rgba(0,0,0,0) 100%)" }} />
          </div>
          <div data-shadewin className={s.abs}>
            <canvas data-paint="eyeshade" aria-hidden className={s.abs} />
            <canvas data-paint="eyeglint" data-glint aria-hidden className={s.abs} />
          </div>
          <canvas data-paint="skin" aria-hidden className={s.abs} style={{ width: "100%", height: "100%" }} />
          <canvas data-paint="face" data-facecv aria-hidden className={s.abs} />
          <div data-lidwin className={s.abs}>
            <canvas data-lid aria-hidden className={s.abs} />
          </div>
        </div>
        {/* the torn sky's shadow on the face, painted once instead of a live drop-shadow */}
        <canvas data-tearsh aria-hidden className={s.full} style={{ pointerEvents: "none" }} />
        <div data-skywrap className={s.fill}>
          <canvas data-paint="sky1" data-skyplate aria-hidden className={s.full} />
          <div data-rim className={s.fill} style={{ background: "linear-gradient(140deg,#FDFBF6 0%,#EFE7D8 60%,#E3D8C4 100%)", clipPath: "circle(0px)" }} />
          <canvas data-rimcv aria-hidden className={s.abs} style={{ width: "100%", height: "calc(100% - 60px)" }} />
        </div>
        <div data-navscrim aria-hidden style={{ position: "absolute", left: 0, right: 0, top: 0, height: 170, pointerEvents: "none", background: "linear-gradient(180deg,rgba(20,38,76,.5) 0%,rgba(20,38,76,.3) 45%,rgba(20,38,76,0) 100%)" }} />
      </div>

      {/* one cloud deck over the whole tilt, from the torn sky down to the horizon (horizon and mid layers; the near one sits above the apple) */}
      <div data-skycl aria-hidden className={s.full} style={{ zIndex: 2, pointerEvents: "none", willChange: "transform" }}>
        {[0, 1].map((l) => (
          <canvas key={l} data-paint="sk1" data-l={l} data-skyl aria-hidden className={s.abs} style={{ willChange: "transform" }} />
        ))}
      </div>

      {/* 2 · apple on the board, by the sea at sunset */}
      <div data-world="2" className={s.world} style={{ zIndex: 1, background: "#3E78C4" }}>
        <canvas data-paint="a8sky" data-plate aria-hidden className={s.abs} style={{ transformOrigin: "0 0" }} />
        <canvas data-a8sea aria-hidden className={s.abs} />
        {[0, 1, 2].map((g) => (
          <canvas key={g} data-paint="b6gull" data-gull2 aria-hidden className={s.abs} style={{ width: 90, height: 40, transformOrigin: "45px 20px" }} />
        ))}
      </div>

      {/* 5 · the beach and the board in the sand, all on the one live ground */}
      <div data-w5clip className={s.fill} style={{ zIndex: 5, pointerEvents: "none", filter: WARM }}>
        <div data-w5cam className={s.cam}>
          {/* one continuous ground (sea, foam, wet and dry sand, flat sky) drawn for the live camera */}
          <canvas data-g18 aria-hidden className={s.abs} style={{ width: "100%", height: "100%", visibility: "hidden", pointerEvents: "none" }} />
          <div data-world="5" className={s.world} style={{ transformOrigin: "0 0" }}>
            <div data-cam className={s.fill}>
              <div data-tall className={s.abs} style={{ width: "100%", height: "220%", transformOrigin: "50% 0" }}>
                <div data-3d="sandboard" style={plate({ left: 0, width: "100%", top: "54.5454%", height: "45.4546%" })} />
              </div>
            </div>
          </div>
          {/* gulls flying in the world, seen from above with soft shadows on the sand, all drawn into one canvas */}
          <div data-bgl aria-hidden className={s.fill} style={{ pointerEvents: "none", visibility: "hidden" }}>
            <canvas data-gcv className={s.full} />
          </div>
        </div>
      </div>

      {/* 3 · the beach clouds, over the ground */}
      <div data-world="3" className={s.world} style={{ zIndex: 5, overflow: "hidden", pointerEvents: "none", filter: WARM }}>
        <div data-cam className={s.cam}>
          {[0, 2].map((l) => (
            <canvas key={l} data-paint="b3c" data-l={l} data-b3c aria-hidden className={s.abs} style={{ transformOrigin: "0 0" }} />
          ))}
        </div>
      </div>
      <canvas data-ball6 aria-hidden className={s.full} style={{ zIndex: 5, pointerEvents: "none", visibility: "hidden" }} />
      <div data-applelayer aria-hidden="true" className={s.fill} style={{ zIndex: 5, pointerEvents: "none", visibility: "hidden" }}>
        <div data-3d="apple8" className={s.fill} />
      </div>
      <canvas data-paint="near1" data-near aria-hidden className={s.abs} style={{ zIndex: 5, pointerEvents: "none", willChange: "transform" }} />

      {/* 6 · the desert arcade */}
      <div data-world="6" className={s.world} style={{ zIndex: 6, background: "#E8A866" }}>
        <div data-cam className={s.cam}>
          <canvas data-paint="desert" data-plate aria-hidden style={plate({ left: "-8%", top: "-8%", width: "116%", height: "116%", visibility: "hidden" })} />
          <div data-3d="arcade8" className={s.fill} />
          <div data-train className={s.abs} style={{ display: "none", alignItems: "flex-end", gap: 2 }}>
            <div style={{ width: 10, height: 9, background: "#4B3A52", borderRadius: "2px 2px 0 0" }} />
            {[0, 1, 2].map((k) => <div key={k} style={{ width: 16, height: 6, background: "#4B3A52" }} />)}
          </div>
          {COMPANIES.map((c, i) => {
            const th = Array.from({ length: 12 }, (_, j) => THOUGHTS[c.v][j % THOUGHTS[c.v].length]);
            return (
              <div key={c.name} style={{ display: "contents" }}>
                <div data-founder data-hover onMouseEnter={() => onFounder(i, true)} onMouseLeave={() => onFounder(i, false)} className={s.abs} style={{ width: 300, height: 600, transformOrigin: "0 0" }}>
                  {/* the plinth is a stone box in the 3D hall; this stand-in shows only until that scene is up */}
                  {c.stand && <div data-plinth style={{ position: "absolute", left: 78, width: 144, top: 540, height: 60, background: "linear-gradient(90deg,#F2D2A6,#D9A874 45%,#8E5A40)", boxShadow: "inset 0 4px 0 rgba(255,240,210,.5)" }} />}
                  {/* the body plate runs 40px below the feet for their contact shadow; standing heads face us and sit over the coat collar, seated ones (seen in three-quarter and from behind) sit under it */}
                  {!c.stand && <canvas data-paint="head" data-v={c.v} data-head aria-hidden style={plate({ left: 105, top: 172, width: 90, height: 110, transformOrigin: "50% 88%" })} />}
                  <canvas data-paint="founder" data-v={c.v} data-body aria-hidden style={plate({ left: 0, top: c.stand ? 140 : 200, width: 300, height: 440, transformOrigin: "50% 90.91%" })} />
                  {c.stand && <canvas data-paint="head" data-v={c.v} data-head aria-hidden style={plate({ left: 105, top: 44, width: 90, height: 110, transformOrigin: "50% 88%" })} />}
                  {th.map((k, j) => (
                    <canvas key={j} data-paint="thought" data-kind={k} data-th aria-hidden className={s.abs} style={{ width: 92, height: 92, transformOrigin: "46px 46px" }} />
                  ))}
                  <div data-res style={plate({ left: 60, top: c.stand ? -116 : 12, width: 180, height: 180, opacity: 0, perspective: 600 })}>
                    <div data-turn className={s.fill} style={{ transformStyle: "preserve-3d" }}>
                      <div style={{ position: "absolute", inset: -34, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(255,236,190,.6),rgba(255,236,190,0))" }} />
                      <canvas data-paint="resolved" data-v={c.v} aria-hidden className={s.fill} style={{ width: 180, height: 180 }} />
                      {c.v === 3 &&
                        ["#3E78C4", "#A8242A", "#2F6F7A"].map((col) => (
                          <canvas key={col} data-paint="planet" data-col={col} data-orb aria-hidden className={s.abs} style={{ width: 24, height: 24 }} />
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {/* the door at the end of the hall: the doorway shows the room's colour, and a painted wood leaf is perspective-mapped onto the 3D hinge (frame, step and light are 3D) */}
          <svg data-door aria-hidden width="100%" height="100%" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none", visibility: "hidden" }}>
            <polygon data-dk="room" fill="#EFE6D6" points="0,0" />
          </svg>
          <div data-leafw aria-hidden className={s.fill} style={{ pointerEvents: "none", visibility: "hidden", transformOrigin: "0 0" }}>
            <div data-dstop style={{ position: "absolute", left: 0, top: 0, width: 20, height: 12, borderRadius: "50% 50% 3px 3px / 80% 80% 3px 3px", background: "radial-gradient(circle at 34% 30%,#F6DE9A 0,#C9973A 45%,#7A5418 100%)", boxShadow: "0 1px 0 rgba(255,236,190,.35) inset,0 2px 3px rgba(20,10,4,.55)", transformOrigin: "50% 100%", visibility: "hidden" }} />
            <div data-leaf style={{ position: "absolute", left: 0, top: 0, width: 480, height: 944, transformOrigin: "0 0", backfaceVisibility: "hidden" }}>
              <canvas data-leafcv width={480} height={944} className={s.abs} style={{ width: 480, height: 944 }} />
              <div data-lsh className={s.fill} style={{ background: "linear-gradient(90deg,rgba(26,16,24,.5) 0,rgba(26,16,24,.5) 76%,rgba(26,16,24,0) 81%)" }} />
              <div data-lsh2 style={{ position: "absolute", left: "76%", right: 0, top: 0, height: "27%", background: "linear-gradient(180deg,rgba(26,16,24,.5) 0,rgba(26,16,24,.5) 80%,rgba(26,16,24,0) 100%)" }} />
              <div data-ldk className={s.fill} style={{ background: "#140B07", opacity: 0 }} />
            </div>
          </div>
        </div>
      </div>

      <div data-qlayer className={s.fill} style={{ zIndex: 6, pointerEvents: "none", visibility: "hidden" }} />

      {/* 7 · the quiet room */}
      <div data-world="7" className={s.world} style={{ zIndex: 7, background: "#E6DCCB" }}>
        {/* the open leaf seen from inside the room once the camera has walked through */}
        <div data-leafbw aria-hidden className={s.fill} style={{ pointerEvents: "none", visibility: "hidden", zIndex: 2, transformOrigin: "0 0" }}>
          <div data-dstop style={{ position: "absolute", left: 0, top: 0, width: 20, height: 12, borderRadius: "50% 50% 3px 3px / 80% 80% 3px 3px", background: "radial-gradient(circle at 34% 30%,#F6DE9A 0,#C9973A 45%,#7A5418 100%)", boxShadow: "0 1px 0 rgba(255,236,190,.35) inset,0 2px 3px rgba(20,10,4,.55)", transformOrigin: "50% 100%", visibility: "hidden" }} />
          <div data-leafb style={{ position: "absolute", left: 0, top: 0, width: 480, height: 944, transformOrigin: "0 0", backfaceVisibility: "hidden" }}>
            <canvas data-leafcv width={480} height={944} className={s.abs} style={{ width: 480, height: 944 }} />
            <div data-lsh className={s.fill} style={{ background: "linear-gradient(90deg,rgba(26,16,24,.5) 0,rgba(26,16,24,.5) 76%,rgba(26,16,24,0) 81%)" }} />
            <div data-lsh2 style={{ position: "absolute", left: "76%", right: 0, top: 0, height: "27%", background: "linear-gradient(180deg,rgba(26,16,24,.5) 0,rgba(26,16,24,.5) 80%,rgba(26,16,24,0) 100%)" }} />
            <div data-ldk className={s.fill} style={{ background: "#140B07", opacity: 0 }} />
          </div>
        </div>
        <div data-cam className={s.cam}>
          <canvas data-paint="room" data-plate aria-hidden className={s.full} />
          <div data-table style={{ position: "absolute", width: 150, height: 70, transform: "translate(-50%,0)" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: "linear-gradient(180deg,#8A5E3E,#5A3A26)" }} />
            <div style={{ position: "absolute", left: 10, top: 10, width: 8, height: 60, background: "#5A3A26" }} />
            <div style={{ position: "absolute", right: 10, top: 10, width: 8, height: 60, background: "#5A3A26" }} />
          </div>
          <div data-3d="roomqueen" style={{ position: "absolute" }} />
          {KEEP.map((k, i) => {
            const p = narrow ? k.pn : k.p;
            return (
              <div key={k.n} data-keep style={{ position: "absolute", left: `${p[0] * 100}%`, top: `${p[1] * 100}%`, transform: narrow ? "translate(-41%,-82%) scale(var(--keepK,.82))" : "translate(-50%,-100%)", display: "flex", flexDirection: "column-reverse", alignItems: "center", gap: 8 }}>
                <div data-kscale style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <KeepObject kind={k.kind} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `rotate(${i % 2 ? 2 : -2.5}deg)` }}>
                  <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 3, maxWidth: tagW, padding: "9px 12px 10px 20px", background: "#F6F0E2", boxShadow: "0 6px 14px rgba(40,24,16,.28)", clipPath: "polygon(12px 0,100% 0,100% 100%,12px 100%,0 50%)", color: "#1E1B18" }}>
                    <div style={{ position: "absolute", left: 8, top: "50%", width: 6, height: 6, marginTop: -3, borderRadius: "50%", background: "#C9B797", boxShadow: "inset 0 1px 1px rgba(0,0,0,.35)" }} />
                    <span style={{ fontFamily: "var(--mono)", fontWeight: 400, fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", opacity: 0.7, marginBottom: 5 }}>No. {k.n}</span>
                    <span style={{ fontFamily: "var(--serif)", fontWeight: 400, fontSize: tagT, lineHeight: 1.1, textWrap: "balance" }}>{k.t}</span>
                    {tagNote && <span style={{ fontSize: 14, lineHeight: 1.4, textWrap: "pretty", color: "rgba(30,27,24,.88)" }}>{k.d}</span>}
                  </div>
                  <div style={{ width: 1, height: 14, background: "rgba(60,40,30,.55)" }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 8 · the night sea */}
      <div data-world="8" className={s.world} style={{ zIndex: 8, background: "#141B33" }}>
        <div data-cam className={s.cam}>
          <canvas data-paint="morning" aria-hidden className={s.full} />
          {/* the sleeve sits behind the night plate, so the arm reaches out of the tear */}
          <div data-armback aria-hidden style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, visibility: "hidden", willChange: "transform", transformOrigin: "0 0", pointerEvents: "none" }}>
            <svg data-armsvg="back" width="1" height="1" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} />
          </div>
          {/* the plate mirrored at its sides and top, behind it while the room's window shows the night smaller than the screen (engine wrap8) */}
          <canvas data-nightwrap aria-hidden className={s.abs} style={{ left: "-45%", top: "-40%", width: "190%", height: "190%", visibility: "hidden", pointerEvents: "none" }} />
          <canvas data-paint="night" data-nightplate aria-hidden className={s.abs} style={{ width: "100%", height: "150%" }} />
          {/* moonlit cloud cards, cut by the same tear as the night plate */}
          <div data-ncl className={s.abs} style={{ width: "100%", height: "150%", overflow: "hidden", pointerEvents: "none" }}>
            {[0, 1, 2].map((l) => (
              <canvas key={l} data-paint="n8c" data-l={l} data-n8c aria-hidden className={s.abs} />
            ))}
          </div>
          <div data-crim className={s.fill} style={{ background: "linear-gradient(140deg,#FDFBF6,#E3D8C4)", clipPath: "circle(0px)" }} />
          <canvas data-paint="moon" data-moon aria-hidden className={s.abs} />
          <canvas data-crimcv aria-hidden className={s.full} style={{ visibility: "hidden", pointerEvents: "none", filter: "drop-shadow(0 5px 8px rgba(6,10,24,.55)) drop-shadow(0 14px 26px rgba(6,10,24,.3))" }} />
          <div data-reflect aria-hidden style={{ position: "absolute", left: "-10%", right: "-10%", top: "106%", textAlign: "center", fontFamily: "var(--serif)", fontStyle: "italic", fontWeight: 400, fontSize: reflSize, lineHeight: 0.8, letterSpacing: "-.03em", whiteSpace: "nowrap", color: "rgba(241,230,200,.5)", filter: "url(#ripple)", willChange: "transform" }}>
            {studioName}
          </div>
        </div>
      </div>

      {/* things that travel between worlds */}
      <div data-carry className={s.fill} style={{ zIndex: 20, pointerEvents: "none" }}>
        <div data-winclip className={s.fill}>
          {/* its own layer from the start: scaled far past the screen as the camera flies through the glass, it was otherwise redrawn at that scale (a 100 ms frame at t 25.1); still, it is redrawn sharp */}
          <div data-wincam className={s.cam} style={{ visibility: "hidden", willChange: "transform" }}>
            <div data-winframe style={{ position: "absolute", border: "14px solid #EFE6D6", borderTopColor: "#F6EFE2", borderLeftColor: "#F3EBDD", borderRightColor: "#DDD1BD", borderBottomColor: "#D6C9B3", boxShadow: "0 0 0 2px rgba(60,40,30,.25),inset 0 0 0 2px rgba(60,40,30,.25),inset 2px 2px 0 3px rgba(60,40,30,.12),0 14px 30px rgba(40,24,16,.25)" }}>
              <canvas data-winsky aria-hidden style={{ position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none" }} />
              <div data-winglass aria-hidden style={{ position: "absolute", inset: "0", pointerEvents: "none", background: "linear-gradient(118deg,rgba(255,250,240,0) 30%,rgba(255,250,240,.07) 40%,rgba(255,250,240,0) 52%),radial-gradient(75% 75% at 100% 0,rgba(255,226,186,.26),rgba(255,226,186,.08) 50%,rgba(255,226,186,0) 100%)", boxShadow: "inset 4px 0 0 #FBF6EC,inset 0 3px 0 #F6F0E4,inset -4px 0 0 #D2C5B0,inset 0 -3px 0 #DBCFBB" }} />
              <div data-winsill aria-hidden style={{ position: "absolute", left: -38, right: -38, top: "calc(100% + 14px)", height: 12, boxSizing: "border-box", background: "linear-gradient(180deg,#F6EFE3,#EAE0CF 35%,#CFC1AA)", borderTop: "1px solid rgba(255,252,244,.8)", borderBottom: "1px solid rgba(70,48,34,.35)", boxShadow: "0 10px 14px -4px rgba(60,40,28,.32)" }} />
              <div style={{ position: "absolute", left: "50%", top: "0", bottom: "0", width: 10, marginLeft: -5, background: "linear-gradient(90deg,#FBF6EC,#EFE6D6 40%,#D8CBB6)", boxShadow: "0 0 0 1px rgba(60,40,30,.2)" }} />
              <div style={{ position: "absolute", top: "44%", left: "0", right: "0", height: 10, marginTop: -5, background: "linear-gradient(180deg,#FBF6EC,#EFE6D6 40%,#D8CBB6)", boxShadow: "0 0 0 1px rgba(60,40,30,.2),0 3px 4px rgba(10,16,34,.35)" }} />
              {/* the sash lock where the two sashes meet: a brass cam on its plate */}
              <div aria-hidden style={{ position: "absolute", top: "44%", left: "50%", width: 22, height: 8, marginTop: -9, marginLeft: -26, borderRadius: 2, background: "linear-gradient(90deg,#7A5A24,#E6C66C 45%,#8E6E2E)", boxShadow: "0 1px 2px rgba(10,16,34,.45)" }}>
                <div style={{ position: "absolute", left: 4, top: -3, width: 12, height: 6, borderRadius: "6px 6px 2px 2px", background: "linear-gradient(180deg,#F3DFA6,#B8964E)", boxShadow: "0 1px 1px rgba(40,24,10,.5)" }} />
                {[2, 18].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 3, width: 2, height: 2, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%,#FFF3C8,#6E4F1E)" }} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
