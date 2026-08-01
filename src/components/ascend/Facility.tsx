import { useState } from "react";
import { Reveal, SectionHeading } from "./Reveal";

const zones = [
  {
    name: "Strength Zone",
    detail: "Eight competition platforms, calibrated plates, no queue policy after 6 pm.",
  },
  { name: "Calisthenics Rig", detail: "Twelve-metre custom rig, rings, parallettes, pegboard." },
  { name: "Functional Training", detail: "Sled track, sandbags, ski ergs, open turf." },
  { name: "Cardio", detail: "Curved treadmills, bikes, rowers — all with data export." },
  { name: "Recovery Lounge", detail: "Compression, soft light, silence. Phones stay outside." },
  { name: "Ice Bath", detail: "Three tubs held at 4°C, monitored daily." },
  { name: "Sauna", detail: "Cedar, 85°C, protocols posted for contrast therapy." },
];

export function Facility() {
  const [active, setActive] = useState(0);

  return (
    <section id="facilities" className="bg-void py-28 lg:py-40">
      <div className="mx-auto max-w-[92rem] px-6 lg:px-12">
        <SectionHeading
          eyebrow="Facility"
          title="Built for the work, not the photographs."
          intro="Seven zones across 14,000 sq ft in Goa. Every square metre earns its place."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <ul className="hairline">
            {zones.map((zone, i) => (
              <li key={zone.name}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className="flex w-full items-center justify-between gap-6 border-b border-border py-7 text-left transition-colors duration-500"
                  style={{ color: active === i ? "var(--foreground)" : "var(--muted-foreground)" }}
                >
                  <span className="text-2xl font-medium tracking-tight lg:text-4xl">
                    {zone.name}
                  </span>
                  <span
                    className="h-px transition-all duration-700"
                    style={{
                      width: active === i ? 64 : 20,
                      background: active === i ? "var(--primary)" : "var(--border)",
                    }}
                  />
                </button>
              </li>
            ))}
          </ul>

          <Reveal className="lg:sticky lg:top-32">
            <div className="rounded-lg border border-border bg-card p-8 lg:p-10">
              <p className="eyebrow">Zone 0{active + 1}</p>
              <p className="mt-6 text-xl leading-snug lg:text-2xl">{zones[active]!.detail}</p>
              <p className="mt-10 text-sm text-muted-foreground">
                Open 5 am – 11 pm · Coaches on floor at all hours
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
