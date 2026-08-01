import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section
      id="contact"
      className="flex min-h-[92vh] items-center"
      style={{ background: "oklch(0.07 0.008 261)" }}
    >
      <div className="mx-auto w-full max-w-[92rem] px-6 py-32 lg:px-12">
        <Reveal>
          <h2 className="max-w-5xl text-[clamp(2.75rem,8.5vw,7.5rem)] leading-[0.94] font-medium">
            The strongest version
            <br />
            of you
            <br />
            <span className="text-muted-foreground">doesn&apos;t exist yet.</span>
          </h2>
        </Reveal>

        <Reveal delay={180} className="mt-20">
          <a href="#assessment" className="btn-ascend !px-10 !py-5">
            Begin Today.
          </a>
        </Reveal>
      </div>
    </section>
  );
}
