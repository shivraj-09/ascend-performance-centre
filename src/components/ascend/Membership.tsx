import { Reveal, SectionHeading } from "./Reveal";

const tiers = [
  {
    name: "Starter",
    price: "₹4,500",
    cadence: "per month",
    line: "Open access with coaching on the floor.",
    includes: ["Full facility access", "Group sessions", "Quarterly assessment", "Recovery lounge"],
  },
  {
    name: "Performance",
    price: "₹8,900",
    cadence: "per month",
    line: "Programmed training, reviewed every week.",
    includes: [
      "Everything in Starter",
      "Individual program",
      "Weekly coach review",
      "Sauna & ice bath",
      "Nutrition framework",
    ],
    featured: true,
  },
  {
    name: "Elite",
    price: "₹16,500",
    cadence: "per month",
    line: "Private coaching and full physical oversight.",
    includes: [
      "Everything in Performance",
      "3 private sessions weekly",
      "Sleep & recovery audit",
      "Monthly massage",
      "Competition preparation",
    ],
  },
];

export function Membership() {
  return (
    <section id="membership" className="bg-background py-28 lg:py-40">
      <div className="mx-auto max-w-[92rem] px-6 lg:px-12">
        <SectionHeading
          eyebrow="Membership"
          title="Three levels of commitment."
          intro="No contracts longer than your patience. Cancel with thirty days' notice, any month."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal
              key={tier.name}
              delay={i * 90}
              className="flex h-full flex-col rounded-lg border p-8 lg:p-10"
            >
              <div
                className="flex h-full flex-col"
                style={{ color: "inherit" }}
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl font-medium">{tier.name}</h3>
                  {tier.featured ? (
                    <span
                      className="rounded-full px-3 py-1 text-[0.6rem] tracking-[0.2em] uppercase"
                      style={{
                        color: "var(--primary)",
                        border: "1px solid color-mix(in oklab, var(--primary) 45%, transparent)",
                      }}
                    >
                      Most chosen
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{tier.line}</p>
                <p className="mt-10 flex items-baseline gap-2">
                  <span className="accent-type text-5xl">{tier.price}</span>
                  <span className="text-xs text-muted-foreground">{tier.cadence}</span>
                </p>
                <ul className="mt-10 space-y-3 text-sm text-secondary-foreground">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" style={{ color: "var(--emerald)" }}>
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={
                    tier.featured ? "btn-ascend mt-12 w-full" : "btn-ghost-ascend mt-12 w-full"
                  }
                >
                  Begin
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
