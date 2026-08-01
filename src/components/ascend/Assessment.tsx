import { useState } from "react";
import { Reveal } from "./Reveal";

type Answers = {
  pullup: string;
  plank: string;
  run: string;
  days: string;
  goal: string;
};

const steps = [
  {
    key: "pullup" as const,
    question: "Can you perform one pull-up?",
    options: ["Not yet", "One or two", "More than five"],
  },
  {
    key: "plank" as const,
    question: "Can you hold a plank for 60 seconds?",
    options: ["Not yet", "Just about", "Comfortably"],
  },
  {
    key: "run" as const,
    question: "Can you run 5 km?",
    options: ["Not yet", "Slowly", "Under 25 minutes"],
  },
  {
    key: "days" as const,
    question: "How many days per week do you train?",
    options: ["0–1", "2–3", "4–5", "6+"],
  },
  {
    key: "goal" as const,
    question: "What is your goal?",
    options: [
      "Fat Loss",
      "Strength",
      "Muscle",
      "Calisthenics",
      "Athletic Performance",
      "General Fitness",
    ],
  },
];

const programs = {
  Foundation: {
    name: "Foundation",
    promise: "Twelve weeks to build the body that never breaks down.",
    detail:
      "Movement literacy, breathing, tendon strength and a training habit that survives real life. Most people who join here never leave the sport again.",
  },
  Performance: {
    name: "Performance",
    promise: "You have a base. Now we make it undeniable.",
    detail:
      "Periodised strength blocks, conditioning that respects recovery, and quarterly testing so progress stops being a feeling and becomes a number.",
  },
  Elite: {
    name: "Elite",
    promise: "For the disciplined, chasing the rare.",
    detail:
      "Muscle-ups, heavy pulls, sub-20 5 kms. Individually programmed, coach-supervised, measured weekly against your own history.",
  },
  Athlete: {
    name: "Athlete",
    promise: "Competition standard. Nothing left to chance.",
    detail:
      "Sport-specific power, Hyrox and race preparation, sleep and nutrition oversight, and recovery protocols built around your calendar.",
  },
};

function recommend(a: Answers): keyof typeof programs {
  let score = 0;
  const advanced = ["More than five", "Comfortably", "Under 25 minutes", "6+"];
  const middle = ["One or two", "Just about", "Slowly", "4–5"];
  for (const value of [a.pullup, a.plank, a.run, a.days]) {
    if (advanced.includes(value)) score += 2;
    else if (middle.includes(value)) score += 1;
  }
  if (score <= 2) return "Foundation";
  if (score <= 4) return "Performance";
  if (a.goal === "Athletic Performance") return "Athlete";
  return score <= 6 ? "Elite" : "Athlete";
}

export function Assessment() {
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [phase, setPhase] = useState<"quiz" | "loading" | "result">("quiz");

  const complete = steps.every((s) => answers[s.key]);
  const result = phase === "result" ? programs[recommend(answers as Answers)] : null;

  const submit = () => {
    setPhase("loading");
    window.setTimeout(() => setPhase("result"), 2100);
  };

  return (
    <section
      id="assessment"
      aria-labelledby="assessment-title"
      className="relative overflow-hidden py-28 lg:py-40"
      style={{ background: "var(--void)" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[140px]"
        style={{ background: "radial-gradient(circle, oklch(0.72 0.16 245 / 22%), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-4xl px-6">
        {phase === "quiz" && (
          <>
            <Reveal className="text-center">
              <p className="eyebrow">Signature Assessment</p>
              <h2
                id="assessment-title"
                className="mt-5 text-4xl leading-[1.02] font-medium sm:text-5xl lg:text-6xl"
              >
                Where do you stand?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
                Five honest answers. No email, no pressure — just the truth about today, and the
                first line of what comes next.
              </p>
            </Reveal>

            <div className="mt-16 space-y-12">
              {steps.map((step, i) => (
                <Reveal key={step.key} delay={i * 60}>
                  <fieldset>
                    <legend className="flex items-baseline gap-4 text-lg font-medium sm:text-xl">
                      <span className="eyebrow !text-[0.65rem]">0{i + 1}</span>
                      {step.question}
                    </legend>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {step.options.map((option) => {
                        const selected = answers[step.key] === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setAnswers((prev) => ({ ...prev, [step.key]: option }))}
                            className="rounded-full px-5 py-3 text-sm transition-all duration-400"
                            style={{
                              border: `1px solid ${selected ? "var(--primary)" : "var(--input)"}`,
                              color: selected ? "var(--primary)" : "var(--secondary-foreground)",
                              background: selected
                                ? "color-mix(in oklab, var(--primary) 12%, transparent)"
                                : "transparent",
                            }}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </Reveal>
              ))}

              <Reveal className="hairline flex flex-col items-center gap-4 pt-10">
                <button
                  type="button"
                  onClick={submit}
                  disabled={!complete}
                  className="btn-ascend disabled:cursor-not-allowed disabled:opacity-35"
                >
                  Continue
                </button>
                <p className="text-xs text-muted-foreground">
                  {complete ? "Ready." : "Answer all five to continue."}
                </p>
              </Reveal>
            </div>
          </>
        )}

        {phase === "loading" && (
          <div className="flex min-h-[46vh] flex-col items-center justify-center gap-8 text-center">
            <p className="eyebrow">Reading your answers</p>
            <div className="relative h-px w-64 overflow-hidden bg-border">
              <span
                className="absolute inset-y-0 w-1/3"
                style={{
                  background: "var(--primary)",
                  animation: "ascend-sweep 1.1s cubic-bezier(0.65,0,0.35,1) infinite",
                }}
              />
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Every plan starts where you actually are — not where you wish you were.
            </p>
          </div>
        )}

        {phase === "result" && result && (
          <div className="animate-fade-in text-center" style={{ animationDuration: "1.1s" }}>
            <p className="eyebrow">Your next chapter</p>
            <h2 className="mt-6 accent-type text-[clamp(3.5rem,12vw,9rem)]">{result.name}</h2>
            <p className="mx-auto mt-8 max-w-xl text-xl leading-snug sm:text-2xl">
              {result.promise}
            </p>
            <p className="mx-auto mt-6 max-w-xl text-muted-foreground">{result.detail}</p>
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              <a href="#membership" className="btn-ascend">
                Start Your Ascension
              </a>
              <button
                type="button"
                className="btn-ghost-ascend"
                onClick={() => {
                  setAnswers({});
                  setPhase("quiz");
                }}
              >
                Answer again
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
