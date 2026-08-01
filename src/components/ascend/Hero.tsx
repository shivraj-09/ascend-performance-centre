import { useEffect, useState } from "react";
import heroImage from "@/assets/hero.jpg";

export function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setOffset(window.scrollY);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroImage}
          alt="An athlete setting up for a deadlift in a dim concrete training hall, chalk dust in the light"
          width={1920}
          height={1088}
          className="h-[115%] w-full object-cover"
          style={{
            transform: `translateY(${offset * 0.18}px) scale(1.06)`,
            filter: "saturate(0.72) contrast(1.05)",
          }}
        />
        <div className="absolute inset-0 veil" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-[92rem] flex-col justify-end px-6 pt-32 pb-16 lg:px-12 lg:pb-20">
        <p
          className="eyebrow animate-fade-in"
          style={{ animationDuration: "1.2s", color: "var(--emerald)" }}
        >
          Goa · Performance Center
        </p>

        <h1
          className="mt-8 max-w-4xl text-[clamp(3rem,10vw,8.5rem)] leading-[0.9] font-medium animate-fade-in"
          style={{ animationDuration: "1.6s" }}
        >
          Become
          <br />
          Stronger
          <br />
          <span className="text-muted-foreground">Than Yesterday.</span>
        </h1>

        <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p
            className="max-w-md text-base leading-relaxed text-secondary-foreground animate-fade-in sm:text-lg"
            style={{ animationDuration: "2s" }}
          >
            The highest standard of coaching, performance and recovery for people who refuse
            average.
          </p>

          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-wrap gap-3">
              <a href="#assessment" className="btn-ascend">
                Start Your Ascension
              </a>
              <a href="#contact" className="btn-ghost-ascend">
                Book Free Trial
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span aria-hidden="true" style={{ color: "var(--primary)" }}>
                ★★★★★
              </span>
              <span className="text-muted-foreground">2,500+ transformations</span>
            </div>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex"
        style={{ animation: "ascend-drift 3.4s ease-in-out infinite" }}
      >
        <span className="eyebrow !text-[0.6rem]">Scroll</span>
        <span className="block h-14 w-px bg-gradient-to-b from-foreground/60 to-transparent" />
      </div>
    </section>
  );
}
