import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import { Reveal, SectionHeading } from "./Reveal";

const coaches = [
  { name: "Arjun Rane", discipline: "Strength", image: coach1, years: "14 yrs" },
  { name: "Maya Fernandes", discipline: "Calisthenics", image: coach2, years: "9 yrs" },
  { name: "Kabir Sethi", discipline: "Endurance", image: coach3, years: "11 yrs" },
];

export function Coaches() {
  return (
    <section id="coaches" className="bg-void py-28 lg:py-40">
      <div className="mx-auto max-w-[92rem] px-6 lg:px-12">
        <SectionHeading eyebrow="Coaches" title="The people who refuse average." />

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-14">
          {coaches.map((coach, i) => (
            <Reveal as="figure" key={coach.name} delay={i * 120} className="group">
              <div className="overflow-hidden rounded-md bg-card">
                <img
                  src={coach.image}
                  alt={`Portrait of ${coach.name}, ${coach.discipline.toLowerCase()} coach at ASCEND`}
                  width={912}
                  height={1200}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                  style={{ filter: "saturate(0.7)" }}
                />
              </div>
              <figcaption className="mt-6 flex items-baseline justify-between">
                <span className="text-xl font-medium">{coach.name}</span>
                <span className="eyebrow !text-[0.62rem]">{coach.discipline}</span>
              </figcaption>
              <p className="mt-2 text-sm text-muted-foreground">{coach.years} on the floor</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
