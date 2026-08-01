import { useScrollProgress } from "@/hooks/use-reveal";
import { Reveal } from "./Reveal";

const chapters = [
  {
    stage: "Day One",
    line: "You show up terrified and do it anyway.",
    mindset: "Doubt, out-voted once.",
    milestone: "First honest push-up",
    strength: 40,
    silhouette: 0.42,
  },
  {
    stage: "Month One",
    line: "The alarm stops being an argument.",
    mindset: "Showing up becomes ordinary.",
    milestone: "First unassisted pull-up",
    strength: 62,
    silhouette: 0.56,
  },
  {
    stage: "Month Three",
    line: "Your friends notice before you do.",
    mindset: "Discipline replaces motivation.",
    milestone: "First 5 km, unbroken",
    strength: 80,
    silhouette: 0.7,
  },
  {
    stage: "Month Six",
    line: "The bar that scared you is a warm-up.",
    mindset: "You train for who you're becoming.",
    milestone: "100 kg deadlift · first handstand",
    strength: 132,
    silhouette: 0.85,
  },
  {
    stage: "One Year",
    line: "You are no longer the person who started.",
    mindset: "Standards, not goals.",
    milestone: "First muscle-up · marathon finished",
    strength: 180,
    silhouette: 1,
  },
];

export function Ascension() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const index = Math.min(chapters.length - 1, Math.floor(progress * chapters.length * 0.999));
  const active = chapters[index]!;

  return (
    <section id="ascension" aria-labelledby="ascension-title" className="relative bg-void">
      <div ref={ref} className="relative" style={{ height: `${chapters.length * 100}vh` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background: `linear-gradient(to right, var(--primary) ${progress * 100}%, transparent ${progress * 100}%)`,
            }}
          />

          <div className="mx-auto grid w-full max-w-[92rem] gap-14 px-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-12">
            <div>
              <p className="eyebrow">The Ascension</p>
              <h2
                id="ascension-title"
                className="mt-4 accent-type text-[clamp(3.5rem,9vw,7rem)]"
              >
                {active.stage}
              </h2>
              <p className="mt-8 max-w-md text-xl leading-snug text-foreground sm:text-2xl">
                {active.line}
              </p>
              <p className="mt-5 max-w-md text-sm text-muted-foreground">{active.mindset}</p>
            </div>

            {/* Evolving form — a rising curve that steepens with the work */}
            <div className="flex justify-center">
              <svg
                viewBox="0 0 220 260"
                aria-hidden="true"
                className="h-[30vh] w-auto"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient id="ascend-curve" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="var(--muted-foreground)" />
                    <stop offset="100%" stopColor="var(--primary)" />
                  </linearGradient>
                  <linearGradient id="ascend-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[0, 1, 2, 3, 4].map((row) => (
                  <line
                    key={row}
                    x1="0"
                    x2="220"
                    y1={20 + row * 52}
                    y2={20 + row * 52}
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                ))}

                {(() => {
                  const p = active.silhouette;
                  const y = (t: number) => 240 - 220 * p * Math.pow(t, 1.6);
                  const points = Array.from({ length: 41 }, (_, i) => {
                    const t = i / 40;
                    return `${(t * 220).toFixed(1)},${y(t).toFixed(1)}`;
                  }).join(" ");
                  return (
                    <g style={{ transition: "all 900ms cubic-bezier(0.16,1,0.3,1)" }}>
                      <polygon points={`0,240 ${points} 220,240`} fill="url(#ascend-area)" />
                      <polyline
                        points={points}
                        fill="none"
                        stroke="url(#ascend-curve)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <circle cx="220" cy={y(1)} r="4" fill="var(--primary)" />
                    </g>
                  );
                })()}
              </svg>
            </div>




            <div className="lg:justify-self-end lg:text-right">
              <p className="eyebrow">Milestone</p>
              <p className="mt-4 text-lg text-foreground">{active.milestone}</p>

              <p className="eyebrow mt-12">Deadlift</p>
              <p className="mt-2 accent-type text-6xl" style={{ color: "var(--primary)" }}>
                {active.strength}
                <span className="ml-2 text-2xl text-muted-foreground">kg</span>
              </p>

              <ol className="mt-12 space-y-3 lg:ml-auto">
                {chapters.map((chapter, i) => (
                  <li
                    key={chapter.stage}
                    className="flex items-center gap-3 text-[0.7rem] tracking-[0.22em] uppercase transition-opacity duration-500 lg:justify-end"
                    style={{ opacity: i === index ? 1 : 0.34 }}
                  >
                    <span className="lg:order-1">{chapter.stage}</span>
                    <span
                      className="block h-px transition-all duration-700 lg:order-2"
                      style={{
                        width: i === index ? 40 : 14,
                        background: i <= index ? "var(--primary)" : "var(--border)",
                      }}
                    />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <Reveal className="mx-auto max-w-3xl px-6 pb-32 text-center">
        <p className="text-2xl leading-snug font-medium sm:text-3xl">
          Nobody arrives strong. They accumulate it — one unglamorous morning at a time.
        </p>
      </Reveal>
    </section>
  );
}
