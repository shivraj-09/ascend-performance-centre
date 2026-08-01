import communityImage from "@/assets/community.jpg";
import { Reveal } from "./Reveal";

const gatherings = ["Sunrise Runs", "In-house Competitions", "Skill Workshops", "Coach Seminars"];

export function Community() {
  return (
    <section id="community" className="relative isolate">
      <img
        src={communityImage}
        alt="Athletes running together at dawn along the coast in Goa"
        width={1600}
        height={1008}
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ filter: "saturate(0.6) brightness(0.55)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(to top, var(--void), transparent 70%)" }}
      />

      <div className="mx-auto max-w-[92rem] px-6 py-32 lg:px-12 lg:py-48">
        <Reveal>
          <p className="eyebrow">Community</p>
          <h2 className="mt-5 max-w-3xl text-4xl leading-[1.05] font-medium lg:text-6xl">
            Discipline is easier in company.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <ul className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {gatherings.map((item) => (
              <li key={item} className="hairline pt-5 text-lg">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
