import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

const SCRIPT = [
  "$ whoami",
  "sulav sangraula — 19, Jhapa, nepal",
  "$ ls ~/toolbox/languages",
  "c.c     cpp/     javascript/     python/",
  "$ cat ~/plans/next.txt",
  "AI / ML — python first, then the maths, then small models.",
].join("\n");

const SPEED = 15;

/** Small terminal that types itself out when it scrolls into view. */
export function Terminal() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(SCRIPT.length);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= SCRIPT.length) window.clearInterval(id);
    }, SPEED);
    return () => window.clearInterval(id);
  }, [inView]);

  const lines = SCRIPT.slice(0, n).split("\n");
  const done = n >= SCRIPT.length;

  return (
    <div ref={ref} className="terminal grain">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.65_0.19_25)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.8_0.15_80)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.7_0.16_150)]" />
        <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
          sulav@room — bash
        </span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[11px] leading-relaxed sm:text-xs">
        {lines.map((line, i) => (
          <div key={i} className={line.startsWith("$") ? "text-sky-soft" : "text-white/70"}>
            {line || " "}
            {i === lines.length - 1 && !done && <span className="caret" />}
          </div>
        ))}
        {done && (
          <div className="text-sky-soft">
            ${" "}
            <span className="caret" />
          </div>
        )}
      </pre>
    </div>
  );
}
