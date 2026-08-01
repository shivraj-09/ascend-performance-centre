import { Reveal, SectionHeading } from "./Reveal";

const programs = [
  {
    name: "Strength",
    note: "Barbell mastery, measured in kilos and years.",
    meta: "3–5 days · Coached",
  },
  { name: "Calisthenics", note: "Command of your own bodyweight.", meta: "4 days · Skill blocks" },
  {
    name: "Athletic Performance",
    note: "Power, speed, change of direction.",
    meta: "4 days · Testing",
  },
  { name: "Endurance", note: "From first 5 km to a marathon finish line.", meta: "5 days · Zones" },
  { name: "Mobility", note: "Range you can control under load.", meta: "Daily · 20 min" },
  { name: "Body Recomposition", note: "Less fat, more muscle, no crash.", meta: "12 weeks" },
  { name: "Hyrox", note: "Race-day simulation, weekly.", meta: "Squad · Seasonal" },
];

export function Programs() {
  return (
    <section id="programs" className="bg-background py-28 lg:py-40">
      <div className="mx-auto max-w-[92rem] px-6 lg:px-12">
        <SectionHeading
          eyebrow="Programs"
          title="Seven disciplines. One standard."
          intro="Each program is a commitment, not a class. You are coached, tested and held to the plan."
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-lg bg-border sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, i) => (
            <Reveal as="li" key={program.name} delay={i * 50} className="group bg-background">
              <a
                href="#assessment"
                className="flex h-full flex-col justify-between gap-14 p-8 transition-colors duration-500 hover:bg-card lg:p-10"
              >
                <span className="eyebrow">0{i + 1}</span>
                <span className="block">
                  <span className="block text-2xl font-medium lg:text-3xl">{program.name}</span>
                  <span className="mt-3 block text-sm text-muted-foreground">{program.note}</span>
                  <span
                    className="mt-8 block text-[0.68rem] tracking-[0.24em] uppercase transition-colors duration-500 group-hover:text-[var(--primary)]"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {program.meta}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
          <li
            className="flex flex-col justify-end p-8 lg:p-10"
            style={{ background: "var(--card)" }}
          >
            <p className="text-lg leading-snug">
              Unsure which one is yours?
              <br />
              <a href="#assessment" className="underline decoration-1 underline-offset-8">
                Take the assessment
              </a>
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
