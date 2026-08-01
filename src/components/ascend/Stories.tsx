import { Reveal, SectionHeading } from "./Reveal";

const stories = [
  {
    headline: "22 kg lighter, and finally sleeping.",
    name: "Rhea, 34",
    body: "She came in for weight loss and stayed for the barbell. Fourteen months later the scale is the least interesting number in her file.",
    marker: "Body Recomposition",
  },
  {
    headline: "From walking breaks to a marathon medal.",
    name: "Vikram, 41",
    body: "First session: 1.2 km, twice. Nineteen months: 42.2 km in Mumbai, negative split, no walking.",
    marker: "Endurance",
  },
  {
    headline: "The muscle-up she was told to forget.",
    name: "Anaya, 27",
    body: "Two years of shoulder pain, then a rebuilt foundation. The clip of her first clean muscle-up is still on the wall.",
    marker: "Calisthenics",
  },
  {
    headline: "He quit smoking to keep up with himself.",
    name: "Joel, 38",
    body: "Nobody lectured him. The training simply made the old habits inconvenient, then irrelevant.",
    marker: "Foundation",
  },
];

export function Stories() {
  return (
    <section id="stories" className="bg-background py-28 lg:py-40">
      <div className="mx-auto max-w-[92rem] px-6 lg:px-12">
        <SectionHeading
          eyebrow="Journeys"
          title="Nobody here has a before photo. They have a beginning."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-lg bg-border lg:grid-cols-2">
          {stories.map((story, i) => (
            <Reveal as="article" key={story.name} delay={i * 70} className="bg-background p-8 lg:p-12">
              <p className="eyebrow">{story.marker}</p>
              <h3 className="mt-6 text-2xl leading-snug font-medium lg:text-3xl">
                {story.headline}
              </h3>
              <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{story.body}</p>
              <p className="mt-8 text-sm" style={{ color: "var(--emerald)" }}>
                {story.name}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
