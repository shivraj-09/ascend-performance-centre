import recoveryImage from "@/assets/recovery.jpg";
import { Reveal } from "./Reveal";

const pillars = [
  { name: "Sleep", body: "Adaptation happens in the dark. We audit it before we add load." },
  { name: "Nutrition", body: "Enough protein, enough food, no moral language around eating." },
  { name: "Mobility", body: "Twenty controlled minutes protects the next twenty years." },
  { name: "Cold Therapy", body: "Used deliberately, timed away from strength work." },
  { name: "Sauna", body: "Heat adaptation for endurance, and for a quieter nervous system." },
  { name: "Massage", body: "In-house therapists, booked around your heaviest weeks." },
];

export function Recovery() {
  return (
    <section id="recovery" className="bg-background">
      <div className="grid lg:grid-cols-2">
        <Reveal className="order-2 flex items-center px-6 py-24 lg:order-1 lg:px-16 lg:py-36">
          <div className="max-w-xl">
            <p className="eyebrow">Recovery</p>
            <h2 className="mt-5 text-4xl leading-[1.05] font-medium lg:text-5xl">
              Training is the request.
              <br />
              Recovery is the reply.
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Nobody gets stronger in the session. You get stronger in the hours after it — and
              those hours are coached here with the same seriousness as a heavy single.
            </p>

            <dl className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <div key={pillar.name} className="hairline pt-5">
                  <dt className="text-lg font-medium">{pillar.name}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <img
            src={recoveryImage}
            alt="Dimly lit recovery lounge with an ice bath and cedar sauna"
            width={1600}
            height={1008}
            loading="lazy"
            className="h-full min-h-[22rem] w-full object-cover lg:min-h-full"
            style={{ filter: "saturate(0.75)" }}
          />
        </div>
      </div>
    </section>
  );
}
