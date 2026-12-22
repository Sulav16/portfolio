import { useState } from "react";
import { useInView } from "@/hooks/useInView";

type Lang = {
  name: string;
  ext: string;
  level: number;
  status: string;
  blurb: string;
  snippet: string;
};

const langs: Lang[] = [
  {
    name: "C",
    ext: "c",
    level: 60,
    status: "learning the fundamentals",
    blurb: "Where I learned that nothing is magic — memory, pointers, and a compiler that never forgives.",
    snippet:
      '#include <stdio.h>\n\nint main(void) {\n    printf("sagarmatha\\n");\n    return 0;\n}',
  },
  {
    name: "C++",
    ext: "cpp",
    level: 55,
    status: "OOP — classes & inheritance",
    blurb: "Objects, classes, inheritance, polymorphism. Turning messy procedural code into something that scales.",
    snippet:
      'class Student {\n    string name;\npublic:\n    Student(string n) : name(n) {}\n    virtual void greet() = 0;\n};',
  },
  {
    name: "JavaScript",
    ext: "js",
    level: 78,
    status: "home turf",
    blurb: "The language that made my pages react. DOM, events, fetch — the browser is my playground.",
    snippet:
      "const learn = (topic) => {\n  console.log(`deep dive: ${topic}`);\n};\n\nlearn('the DOM');",
  },
  {
    name: "Python",
    ext: "py",
    level: 65,
    status: "the road into AI / ML",
    blurb: "My shortcut for thinking out loud — scripts, data, and the language I'll learn machine learning in.",
    snippet: "def next_step(day):\n    return day + 1\n\nprint(next_step(1))",
  },
];

function LangCard({ lang, index }: { lang: Lang; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [open, setOpen] = useState(false);

  return (
    <div
      ref={ref}
      className="tool grain"
      style={{ transitionDelay: `${index * 80}ms`, opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(16px)" }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-serif text-2xl leading-none">{lang.name}</h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-soft">.{lang.ext}</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{lang.blurb}</p>

      <div className="mt-5 flex items-center gap-3">
        <div className="meter">
          <i style={{ width: inView ? `${lang.level}%` : "0%" }} />
        </div>
        <span className="font-mono text-[10px] text-muted-foreground tabular-nums">{lang.level}</span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-midnight/80">{lang.status}</span>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="link-underline font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-sky-soft hover:text-foreground"
        >
          {open ? "hide code" : "peek at code"}
        </button>
      </div>

      {open && (
        <pre className="snippet">{lang.snippet}</pre>
      )}
    </div>
  );
}

export function LanguageToolbox() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {langs.map((l, i) => (
        <LangCard key={l.name} lang={l} index={i} />
      ))}
    </div>
  );
}
