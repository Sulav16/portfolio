import { useEffect, useId, useRef } from "react";

const CODE: Array<[number, number, "a" | "b" | "c"]> = [
  [0, 34, "a"], [0, 56, "b"], [8, 42, "c"], [8, 52, "a"], [16, 34, "b"], [8, 28, "c"], [0, 20, "a"],
];
const STARS = [[44,56,1.5],[90,80,1.1],[130,50,1.3],[170,74,1],[240,52,1.2],[290,84,1.1],[330,60,1.4],[360,120,1],[60,130,1],[210,130,1.1],[310,150,1.1]];
const MOTES = [[60,120],[110,180],[170,110],[230,200],[300,150],[350,210],[80,210]];
const KEYS = [0, 1, 2, 3, 4];

export function CoderWindowScene() {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const id = (n: string) => `${n}-${uid}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.setAttribute("data-paused", String(!e.isIntersecting)));
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const c = (v: number) => Math.max(-1, Math.min(1, v)).toFixed(3);
        el.style.setProperty("--px", c(((e.clientX - r.left) / r.width - 0.5) * 2));
        el.style.setProperty("--py", c(((e.clientY - r.top) / r.height - 0.5) * 2));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  const toggleNight = () => document.documentElement.classList.toggle("night");

  return (
    <div ref={ref} className="cw-scene window-pane grain relative aspect-[4/5] w-full overflow-hidden rounded-md">
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute left-[7px] top-[7px] h-[calc(100%-14px)] w-[calc(100%-14px)]"
        role="img"
        aria-label="Illustration of a coder seen from behind in a white ergonomic chair, headphones on, at a curved ultrawide monitor with a glass-front PC and a MacBook, a coffee mug, plants and a cat on the windowsill, with hills and a stupa outside and soft blue lighting"
      >
        <defs>
          <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="cw-stop-top" />
            <stop offset="1" className="cw-stop-bottom" />
          </linearGradient>
          <linearGradient id={id("desk")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="cw-stop-d1" />
            <stop offset="1" className="cw-stop-d2" />
          </linearGradient>
          <linearGradient id={id("wp")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className="cw-stop-wp1" />
            <stop offset="1" className="cw-stop-wp2" />
          </linearGradient>
          <radialGradient id={id("glow")}>
            <stop offset="0" className="cw-stop-rgb" />
            <stop offset="1" className="cw-stop-rgb cw-stop-clear" />
          </radialGradient>
          <radialGradient id={id("warm")}>
            <stop offset="0" className="cw-stop-warm" />
            <stop offset="1" className="cw-stop-warm cw-stop-clear" />
          </radialGradient>
          <clipPath id={id("open")}><rect x="20" y="30" width="360" height="220" rx="3" /></clipPath>
          <clipPath id={id("scr")}><path d="M59 266 Q155 252 251 266 L251 332 Q155 318 59 332Z" /></clipPath>
        </defs>

        <rect width="400" height="500" className="cw-wall" />
        <ellipse cx="155" cy="300" rx="130" ry="56" fill={`url(#${id("glow")})`} className="cw-rgbfx" />

        {/* Full-width window view */}
        <g clipPath={`url(#${id("open")})`}>
          <rect x="20" y="30" width="360" height="220" fill={`url(#${id("sky")})`} />
          <circle cx="200" cy="66" r="26" className="cw-sun cw-halo" />
          <circle cx="200" cy="66" r="13" className="cw-sun" />
          <g className="cw-stars">
            {STARS.map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} className="cw-star" />)}
          </g>
          <g className="cw-cloud" style={{ animationDelay: "-20s" }}>
            <ellipse cx="40" cy="80" rx="26" ry="7" className="cw-cloudfill" />
            <ellipse cx="58" cy="74" rx="15" ry="7" className="cw-cloudfill" />
          </g>
          <g className="cw-cloud" style={{ animationDelay: "-55s", animationDuration: "95s" }}>
            <ellipse cx="40" cy="140" rx="20" ry="5" className="cw-cloudfill" />
            <ellipse cx="52" cy="136" rx="11" ry="5" className="cw-cloudfill" />
          </g>
          <g className="cw-par cw-par-far">
            <path d="M0 196 Q90 160 160 188 T290 178 T400 192 V250 H0Z" className="cw-hf" />
            <path d="M284 182 a16 16 0 0 1 32 0Z" className="cw-hm" />
            <rect x="295" y="158" width="10" height="8" className="cw-hm" />
            <path d="M296 158 L300 138 L304 158Z" className="cw-gold" />
          </g>
          <g className="cw-par cw-par-mid">
            <path d="M0 222 Q100 190 190 214 T400 208 V250 H0Z" className="cw-hm" />
          </g>
          <g className="cw-par cw-par-near">
            {[[40, 228, 16, 24], [62, 222, 14, 30], [84, 230, 18, 22], [310, 226, 16, 26], [332, 220, 14, 32], [352, 228, 18, 24]].map(([x, y, w, h]) => (
              <g key={x}>
                <rect x={x} y={y} width={w} height={h} className="cw-hn" />
                <rect x={x + 4} y={y + 6} width="3" height="4" className="cw-lit" />
              </g>
            ))}
            <path d="M0 244 Q200 230 400 244 V250 H0Z" className="cw-hn" />
          </g>
          <path d="M0 0 q4 -4 8 0 q4 -4 8 0" className="cw-bird" />
          {MOTES.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.3" className="cw-mote" style={{ animationDelay: `${-i * 2.3}s` }} />
          ))}
        </g>
        <rect x="20" y="30" width="360" height="220" rx="3" className="cw-frame" />
        <rect x="137" y="30" width="6" height="220" className="cw-bar" />
        <rect x="257" y="30" width="6" height="220" className="cw-bar" />
        <rect x="20" y="100" width="360" height="6" className="cw-bar" />
        <rect x="10" y="250" width="380" height="8" rx="2" className="cw-sill" />

        {/* Sill: two plants + cat */}
        {[0, 294].map((dx) => (
          <g key={dx} transform={`translate(${dx} 0)`}>
            <path d="M36 250 L39 236 H53 L56 250Z" className="cw-pot" />
            <g className="cw-sway" style={{ animationDelay: `${-dx / 60}s` }}>
              <ellipse cx="46" cy="226" rx="4" ry="11" className="cw-leaf" transform="rotate(-26 46 226)" />
              <ellipse cx="46" cy="224" rx="4" ry="12" className="cw-leaf" />
              <ellipse cx="46" cy="226" rx="4" ry="11" className="cw-leaf" transform="rotate(26 46 226)" />
            </g>
          </g>
        ))}
        <g transform="translate(100 0)">
          <path d="M10 248 C26 246 30 232 22 224" className="cw-tail" />
          <ellipse cx="0" cy="236" rx="11" ry="14" className="cw-cat" />
          <g className="cw-cathead">
            <circle cx="0" cy="217" r="8" className="cw-cat" />
            <path d="M-8 213 L-7 203 L-1 210Z" className="cw-cat cw-ear" />
            <path d="M8 213 L7 203 L1 210Z" className="cw-cat" />
          </g>
          <path d="M-9 240 Q0 232 9 240" className="cw-catrim" />
        </g>

        {/* Desk */}
        <rect y="350" width="400" height="150" fill={`url(#${id("desk")})`} />
        <path d="M30 355 L150 355 L215 488 L70 488Z" className="cw-shaft" />
        <rect y="350" width="400" height="5" className="cw-deskedge" />
        <rect y="488" width="400" height="12" className="cw-underglow cw-rgbfx" />

        {/* Desk lamp (click to toggle day/night) */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Toggle day and night"
          className="cw-lamp"
          onClick={toggleNight}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggleNight()}
        >
          <ellipse cx="38" cy="318" rx="34" ry="30" fill={`url(#${id("warm")})`} className="cw-warmglow" />
          <ellipse cx="38" cy="350" rx="12" ry="3" className="cw-w3" />
          <path d="M38 350 L30 322 L44 306" className="cw-lamparm" />
          <path d="M38 300 L56 308 L50 316 L34 308Z" className="cw-lamphead" />
        </g>

        {/* Curved ultrawide monitor */}
        <rect x="150" y="332" width="10" height="20" className="cw-w3" />
        <ellipse cx="155" cy="352" rx="28" ry="3.5" className="cw-w3" />
        <path d="M56 262 Q155 248 254 262 L254 336 Q155 322 56 336Z" className="cw-w1 cw-bezel" />
        <path d="M59 266 Q155 252 251 266 L251 332 Q155 318 59 332Z" fill={`url(#${id("wp")})`} />
        <g clipPath={`url(#${id("scr")})`}>
          <ellipse cx="210" cy="290" rx="22" ry="11" className="cw-wpcloud" />
          <ellipse cx="226" cy="284" rx="14" ry="10" className="cw-wpcloud" />
          <rect x="59" y="312" width="192" height="24" className="cw-wpgrass" />
          <rect x="62" y="268" width="104" height="58" rx="3" className="cw-codebg" />
          <rect x="64" y="283" width="100" height="7.4" className="cw-hl" />
          {CODE.map(([ind, w, tone], i) => (
            <rect
              key={i}
              x={72 + ind}
              y={274 + i * 7.8}
              width={w}
              height="3.2"
              rx="1.6"
              className={`cw-line cw-c${tone}`}
              style={{ animationDelay: `${i * 0.7}s` }}
            />
          ))}
          <rect x="100" y="312" width="3.6" height="6" className="cw-caret-bar cw-cb" />
        </g>
        <path d="M70 258 Q155 246 240 258" className="cw-rgbline cw-rgbfx" />

        {/* Tower PC with glass front and fan rings */}
        <rect x="274" y="256" width="72" height="92" rx="5" className="cw-w1 cw-case" />
        <rect x="279" y="261" width="62" height="82" rx="3" className="cw-glass" />
        {[284, 318].map((cy) => (
          <g key={cy}>
            <circle cx="310" cy={cy} r="15" className="cw-rgbline cw-rgbfx" />
            <g className="cw-fan" style={{ transformOrigin: `310px ${cy}px` }}>
              <path
                d={`M310 ${cy} l0 -12 M310 ${cy} l10.4 6 M310 ${cy} l-10.4 6`}
                className="cw-blade"
              />
            </g>
          </g>
        ))}

        {/* MacBook: open, front-right of the desk */}
        <rect x="266" y="372" width="104" height="62" rx="4" className="cw-mac" />
        <rect x="270" y="376" width="96" height="54" rx="2" className="cw-screen" />
        <rect x="308" y="376" width="20" height="3" rx="1.5" className="cw-dark" />
        <rect x="276" y="386" width="22" height="22" rx="3" className="cw-album" />
        <circle cx="287" cy="397" r="6" className="cw-vinyl" />
        <rect x="304" y="388" width="34" height="3" rx="1.5" className="cw-txt" />
        <rect x="304" y="395" width="24" height="2.4" rx="1.2" className="cw-txt cw-txt2" />
        {KEYS.map((i) => (
          <rect
            key={i}
            x={338 + i * 5}
            y="396"
            width="3"
            height="12"
            rx="1"
            className="cw-meq"
            style={{ animationDuration: `${0.55 + i * 0.12}s`, animationDelay: `${i * 0.1}s` }}
          />
        ))}
        <rect x="276" y="418" width="84" height="2.4" rx="1.2" className="cw-txt cw-txt3" />
        <rect x="276" y="418" width="84" height="2.4" rx="1.2" className="cw-prog" />
        <rect x="254" y="434" width="128" height="4" rx="2" className="cw-w3" />
        <path d="M254 438 L382 438 L388 448 L248 448Z" className="cw-mbase" />
        <rect x="302" y="441" width="32" height="3" rx="1.5" className="cw-w3" />

        {/* Keyboard + mouse */}
        <path d="M92 386 L218 386 L226 404 L84 404Z" className="cw-kbd" />
        <path d="M95 392 H215 M93 398 H217" className="cw-keyrow" />
        <path d="M84 404 L226 404" className="cw-rgbline cw-rgbfx" />

        {/* Mug + succulent */}
        <g transform="translate(40 410)">
          <path d="M8 -4 q-4 -8 0 -14 q4 -6 0 -12" className="cw-steam" />
          <path d="M15 -4 q-4 -8 0 -14 q4 -6 0 -12" className="cw-steam cw-steam-2" />
          <ellipse cx="12" cy="26" rx="18" ry="4" className="cw-w3" />
          <rect width="24" height="24" rx="6" className="cw-mug" />
          <ellipse cx="12" cy="1" rx="10" ry="2" className="cw-coffee" />
          <path d="M24 6 q8 0 8 6 t-8 6" className="cw-handle" />
        </g>
        <g transform="translate(78 414)">
          <path d="M0 18 L3 6 H15 L18 18Z" className="cw-pot" />
          <path d="M9 8 q-9 -6 -6 -12 q6 2 6 12 q0 -10 6 -12 q3 6 -6 12" className="cw-leaf" />
        </g>

        {/* Coder, seen from behind, in a light mesh chair */}
        <g transform="translate(155 0)">
          <g className="cw-chest">
            <path d="M-44 500 C-44 440 -38 402 0 392 C38 402 44 440 44 500Z" className="cw-shirt" />
          </g>
          <rect x="-8" y="364" width="16" height="30" rx="6" className="cw-skin" />
          <path d="M-26 398 Q0 380 26 398 Q0 410 -26 398Z" className="cw-hood" />
          <path d="M-38 412 C-52 412 -62 404 -66 398" className="cw-arm" />
          <path d="M38 412 C58 412 72 406 76 400" className="cw-arm" />
          <ellipse cx="-70" cy="396" rx="8" ry="5" className="cw-skin cw-tap" />
          <g className="cw-mouse">
            <ellipse cx="82" cy="398" rx="6" ry="8" className="cw-mousebody" />
            <ellipse cx="80" cy="393" rx="8" ry="5" className="cw-skin" />
          </g>
          <path d="M-34 500 V414 Q-34 398 -18 398 H18 Q34 398 34 414 V500Z" className="cw-chair" />
          <path d="M-12 404 V500 M0 400 V500 M12 404 V500" className="cw-stitch" />
          <path d="M-30 420 V500 M30 420 V500" className="cw-chair-accent" />
          <rect x="-22" y="368" width="44" height="26" rx="10" className="cw-headrest" />
          <g className="cw-look">
            <g className="cw-head">
              <ellipse cx="-17" cy="352" rx="3.5" ry="6" className="cw-skin" />
              <ellipse cx="17" cy="352" rx="3.5" ry="6" className="cw-skin" />
              <path d="M-17 352 C-19 322 -6 320 0 320 C8 320 19 322 17 352 C16 366 9 372 0 372 C-9 372 -16 366 -17 352Z" className="cw-hair" />
              <path d="M-8 332 Q0 326 9 332" className="cw-hairhi" />
              <path d="M-18 346 C-18 314 18 314 18 346" className="cw-band" />
              <ellipse cx="-18" cy="352" rx="6" ry="9" className="cw-phones" />
              <ellipse cx="-18" cy="352" rx="2.8" ry="5.4" className="cw-ring" />
              <ellipse cx="18" cy="352" rx="6" ry="9" className="cw-phones" />
              <ellipse cx="18" cy="352" rx="2.8" ry="5.4" className="cw-ring" />
            </g>
          </g>
        </g>

        <text x="140" y="318" className="cw-note" style={{ animationDelay: "0s" }} aria-hidden>♪</text>
        <text x="172" y="314" className="cw-note" style={{ animationDelay: "1.4s" }} aria-hidden>♫</text>
        <text x="156" y="300" className="cw-note" style={{ animationDelay: "2.8s" }} aria-hidden>♬</text>
      </svg>
    </div>
  );
}
