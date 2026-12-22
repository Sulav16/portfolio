import { createFileRoute } from "@tanstack/react-router";
import { Clock } from "@/components/Clock";
import { CursorGlow } from "@/components/CursorGlow";
import { LanguageToolbox } from "@/components/LanguageToolbox";
import { Reveal } from "@/components/Reveal";
import { ScrollRail } from "@/components/ScrollRail";
import { Terminal } from "@/components/Terminal";
import { useRoomLights } from "@/hooks/useRoomLights";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sulav Sangraula — Web Developer in Progress" },
      {
        name: "description",
        content:
          "The blue-lit corner of the internet of Sulav Sangraula, an 19-year-old developer from Nepal who writes C, C++, JavaScript and Python — and is headed toward AI / ML.",
      },
      { property: "og:title", content: "Sulav Sangraula — Web Developer in Progress" },
      {
        property: "og:description",
        content:
          "A small room where Sulav pins what he's learning (C, C++ OOP, JavaScript, Python), what he's making, and where he's pointed: AI / ML.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const achievements = [
{
when: "the beginning",
title: "C taught me how to think",
body: "My first step into programming. Learning logic, understanding how programs work, and turning problems into something a computer could solve.",
rotate: "-3deg",
},
{
when: "then",
title: "HTML, CSS & JavaScript",
body: "From structuring pages to styling them and making things interactive. This was where I started bringing ideas to life on the web.",
rotate: "2.5deg",
},
{
when: "after that",
title: "OOP with C++",
body: "Moving beyond the basics into classes, objects, inheritance, and polymorphism. A new way to think about structuring programs.",
rotate: "-1.5deg",
},
{
when: "lately",
title: "Python & the world of AI",
body: "Exploring Python and its libraries, with my curiosity leading toward AI, machine learning, and computer vision. There's a lot left to discover.",
rotate: "3.5deg",
},
];

const now = [
{ label: "Exploring", value: "Python libraries for data analysis and AI/ML" },
{ label: "Practising", value: "DSA and problem-solving, one challenge at a time" },
{ label: "Building", value: "small AI/ML and computer vision projects" },
{ label: "On the side", value: "web projects, whenever an idea strikes" },
];


const compass = [
  {
    status: "started",
    title: "Python as the daily language",
    body: "Scripts, data handling, and getting comfortable with the libraries everyone actually uses.",
    done: true,
  },
  {
    status: "in progress",
    title: "The maths underneath",
    body: "Linear algebra, probability, statistics — self-taught, slowly, one topic at a time.",
    done: true,
  },
  {
    status: "next",
    title: "Small models, real data",
    body: "scikit-learn first. Then a neural network or two, built by hand so I know what's inside.",
    done: false,
  },
  {
    status: "someday",
    title: "Something worth showing",
    body: "A project that uses AI to do a small, useful thing well — not a demo, a tool.",
    done: false,
  },
];

const projects = [
{ name: "sulavsangraula.com.np", desc: "my little corner of the internet", stack: "HTML · CSS · JavaScript · React" },
{ name: "web experiments", desc: "small interfaces & UI experiments", stack: "React · JavaScript · CSS" },
{ name: "stock portfolio analysis", desc: "a C project exploring stock tracking and portfolio management", stack: "C · File Handling" },
{ name: "hand gesture experiments", desc: "real-time hand tracking and gesture-based interaction", stack: "Python · OpenCV · MediaPipe" },
{ name: "machine learning experiments", desc: "data analysis, visualisation, and predictive models", stack: "Python · NumPy · pandas · scikit-learn" },
{ name: "python experiments", desc: "small scripts and experiments while learning", stack: "Python · OOP" },
];


function Index() {
  const { on, toggle } = useRoomLights();

  return (
    <main className="relative min-h-screen text-foreground">
      <ScrollRail />
      <CursorGlow />

      {/* Top bar — like a shelf strip above the room */}
      <header className="container-room flex flex-wrap items-center justify-between gap-4 pt-8 pb-6">
        <a href="#top" className="flex items-center gap-2 font-mono text-sm">
          <span className="inline-block h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--lamp)]" />
          <span className="text-muted-foreground">~/</span>
          <span className="text-foreground">sulav</span>
        </a>
        <nav className="hidden gap-6 font-mono text-xs uppercase tracking-[0.16em] md:flex">
          <a href="#wall" className="link-underline text-muted-foreground hover:text-foreground">Wall</a>
          <a href="#desk" className="link-underline text-muted-foreground hover:text-foreground">Desk</a>
          <a href="#toolbox" className="link-underline text-muted-foreground hover:text-foreground">Toolbox</a>
          <a href="#compass" className="link-underline text-muted-foreground hover:text-foreground">Compass</a>
          <a href="#shelf" className="link-underline text-muted-foreground hover:text-foreground">Shelf</a>
          <a href="#note" className="link-underline text-muted-foreground hover:text-foreground">Say hi</a>
        </nav>
        <div className="flex items-center gap-4">
          <Clock />
          <button
            type="button"
            onClick={toggle}
            className="lamp-btn"
            aria-pressed={!on}
            title={on ? "switch to evening — lamp on" : "switch back to daylight"}
          >
            <span className="bulb" aria-hidden />
            <span>{on ? "daylight" : "lamp on"}</span>
          </button>
        </div>
      </header>

      {/* HERO — the window into the sky */}
      <section id="top" className="container-room pt-10 pb-24 sm:pt-16 sm:pb-32">
        <div className="grid items-center gap-10 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-sky-soft">
              welcome in — mind the cables
            </p>
            <h1 className="font-serif text-5xl leading-[1.02] sm:text-7xl">
              Hey, I'm <em className="text-accent">Sulav.</em>
              <br />
              This is my corner of the internet.
            </h1>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
            I'm a 19-year-old tech enthusiast, student, and developer from Nepal, passionate
            about learning and building new things. With a foundation in C, C++ OOP, JavaScript, 
            and Python, I'm drawn to the world of AI, machine learning, and computer vision —
            exploring  how machines learn, see, and make sense of the world. This is a small,
            blue-lit room where I pin it all. Pull up a chair.


            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#toolbox"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_10px_30px_-12px_var(--sky)] transition-transform hover:-translate-y-0.5"
              >
                See the toolbox
                <span aria-hidden>→</span>
              </a>
              <span className="font-mono text-xs text-muted-foreground">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 align-middle shadow-[0_0_8px_oklch(0.75_0.18_150)]" />
                {"  "}open to learning & interesting conversations
              </span>
            </div>
          </div>

          {/* The window pane */}
          <div className="sm:col-span-5">
            <div className="window-pane grain relative aspect-[4/5] w-full overflow-hidden rounded-md">
              <div className="absolute inset-6 grid grid-cols-2 grid-rows-2 gap-1.5">
                <div className="rounded-sm bg-gradient-to-b from-sky-soft/60 to-sky/30" />
                <div className="rounded-sm bg-gradient-to-b from-sky-soft/50 to-sky/20" />
                <div className="rounded-sm bg-gradient-to-b from-sky/30 to-deep/10" />
                <div className="rounded-sm bg-gradient-to-b from-sky/20 to-deep/10" />
              </div>
              <span className="celestial" aria-hidden />
              {/* Stars — quiet by day, loud by night */}
              <div className="stars pointer-events-none absolute inset-0">
                <span className="absolute left-[18%] top-[22%] h-1 w-1 rounded-full bg-cloud/70 blur-[0.5px]" />
                <span className="absolute left-[62%] top-[14%] h-[3px] w-[3px] rounded-full bg-cloud/80" />
                <span className="absolute left-[78%] top-[38%] h-[2px] w-[2px] rounded-full bg-cloud/60" />
                <span className="absolute left-[30%] top-[60%] h-[2px] w-[2px] rounded-full bg-cloud/50" />
                <span className="absolute left-[48%] top-[46%] h-[2px] w-[2px] rounded-full bg-cloud/70" />
                <span className="absolute left-[12%] top-[74%] h-[2px] w-[2px] rounded-full bg-cloud/60" />
                <span className="absolute left-[68%] top-[68%] h-1 w-1 rounded-full bg-cloud/50 blur-[0.5px]" />
              </div>
              {/* Windowsill */}
              <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-b from-[oklch(0.78_0.06_70)] to-[oklch(0.62_0.07_60)] shadow-[0_-2px_8px_-2px_rgba(0,0,0,0.15)]" />
            </div>
            <p className="mt-3 text-right font-hand text-lg text-muted-foreground">
              ↑ view from my desk, Jhapa evening
            </p>
          </div>
        </div>
      </section>

      {/* THE WALL — corkboard of pinned milestones */}
      <section id="wall" className="container-room py-20 sm:py-28">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <span className="tag">01 — the wall</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl">My journey so far</h2>
          </div>
          <p className="hidden max-w-xs text-sm text-muted-foreground sm:block">
            Little milestones I keep around so the hard days feel smaller.
          </p>
        </div>

        <div className="grid gap-y-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 90}>
              <div
                className="pin grain relative transition-transform duration-300 hover:rotate-0 hover:-translate-y-1"
                style={{ transform: `rotate(${a.rotate})` }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-midnight/75">
                  {a.when}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-snug">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-midnight/75">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* THE DESK — what I'm doing right now */}
      <section id="desk" className="py-20 sm:py-28">
        <div className="container-room">
          <span className="tag">02 — the desk</span>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl">Right this minute</h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <ul className="divide-y divide-border rounded-xl border border-border bg-card shadow-[0_20px_40px_-24px_color-mix(in_oklch,var(--sky-soft)_50%,transparent)]">
                {now.map((row) => (
                  <li key={row.label} className="grid grid-cols-[140px_1fr] items-baseline gap-4 px-6 py-5">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-sky-soft">
                      {row.label}
                    </span>
                    <span className="text-base">{row.value}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Terminal />
              </div>
            </div>

            {/* Sticky note */}
            <div
              className="sticky relative sm:col-span-5 rounded-sm p-6"
              style={{ transform: "rotate(-2deg)" }}
            >
              <p className="font-hand text-2xl leading-snug">
                remember: every expert was once a beginner who refused to give up.
              </p>
              <p className="mt-4 text-right font-hand text-base opacity-60">— me, daily</p>
            </div>
          </div>
        </div>
      </section>

      {/* THE TOOLBOX — languages I actually write */}
      <section id="toolbox" className="container-room py-20 sm:py-28">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <span className="tag">03 — the toolbox</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl">Languages I write</h2>
          </div>
          <p className="hidden max-w-xs text-sm text-muted-foreground sm:block">
            Four languages, four different ways of thinking. Click through the code to see them.
          </p>
        </div>

        <LanguageToolbox />

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          also poking at: <span className="text-sky-soft">git &amp; github</span> ·{" "}
          <span className="text-sky-soft">html / css</span> ·{" "}
          <span className="text-sky-soft">data structures</span> ·{" "}
          <span className="text-sky-soft">ai / ml concepts</span>
        </p>
      </section>

      {/* THE COMPASS — where I'm pointed */}
      <section id="compass" className="py-20 sm:py-28">
        <div className="container-room">
          <span className="tag">04 — the compass</span>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl">
            Pointed at <em className="text-accent">AI / ML</em>
          </h2>

          <div className="mt-12 grid gap-10 sm:grid-cols-12">
            <Reveal className="sm:col-span-7">
              <ol className="path space-y-8">
                {compass.map((step) => (
                  <li key={step.title} className={`path-step ${step.done ? "done" : ""}`}>
                    <i aria-hidden />
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-soft">
                      {step.status}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl leading-snug">{step.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <div className="sm:col-span-5">
              <div className="rounded-xl border border-border bg-card p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-soft">
                  why this direction
                </p>
                <p className="mt-4 font-serif text-2xl leading-snug">
                  Because it's the part of computing that can surprise you — you write the rules,
                  and it still finds something you didn't.
                </p>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  For now that means Python, a bit of maths, and a lot of curiosity. I'd rather
                  understand a small model properly than copy a big one and call it a day.
                </p>
              </div>
              <div
                className="sticky mt-6 rounded-sm p-6"
                style={{ transform: "rotate(1.5deg)" }}
              >
                <p className="font-hand text-xl leading-snug">
                  aim: build one small AI thing that's genuinely useful.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE SHELF — projects & practice */}
      <section id="shelf" className="container-room py-20 sm:py-28">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <span className="tag">05 — the shelf</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl">Things I'm working on</h2>
          </div>
          <a href="#note" className="link-underline hidden font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground sm:inline">
            ask about any of these →
          </a>
        </div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {projects.map((p) => (
            <a
              key={p.name}
              href="#note"
              className="group flex items-baseline justify-between gap-6 bg-card px-6 py-7 transition-colors hover:bg-[color-mix(in_oklch,var(--sky)_15%,var(--card))]"
            >
              <div>
                <h3 className="font-serif text-2xl">
                  {p.name}
                  <span className="ml-3 font-sans text-sm font-normal text-muted-foreground">
                    {p.desc}
                  </span>
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-sky-soft">
                  {p.stack}
                </p>
              </div>
              <span className="font-serif text-2xl text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent">
                →
              </span>
            </a>
          ))}
        </div>
        <div className="shelf mt-2" />
      </section>

      {/* SAY HI */}
      <section id="note" className="container-room py-24 sm:py-36">
        <span className="tag">06 — knock knock</span>
        <h2 className="mt-4 font-serif text-4xl leading-[1.05] sm:text-6xl">
          If anything here resonated,
          <br />
          <em className="text-accent">send me a note.</em>
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <a
            href="https://sulavsangraula.com.np/"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent hover:bg-[color-mix(in_oklch,var(--lamp)_10%,var(--card))]"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-soft">Website</p>
              <p className="mt-2 font-serif text-2xl">sulavsangraula.com.np</p>
            </div>
            <span className="font-serif text-3xl text-muted-foreground group-hover:text-accent">↗</span>
          </a>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "GitHub", href: "https://github.com/Sulav16" },
              { label: "Instagram", href: "https://www.instagram.com/sulav_sangroula/" },
              { label: "Facebook", href: "https://www.facebook.com/sulav.sangroula" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-start justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-sky hover:bg-[color-mix(in_oklch,var(--sky)_10%,var(--card))]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-soft">
                  social
                </span>
                <span className="mt-6 font-serif text-xl">{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="container-room flex flex-col gap-3 border-t border-border py-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>// built late at night, with care</span>
        <button type="button" onClick={toggle} className="link-underline text-left hover:text-foreground">
          {on ? "lights off when you leave →" : "welcome back — lights are on →"}
        </button>
      </footer>
    </main>
  );
}
