import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Programs", href: "#programs" },
  { label: "Journey", href: "#ascension" },
  { label: "Coaches", href: "#coaches" },
  { label: "Facilities", href: "#facilities" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-700"
      style={{
        backgroundColor: stuck ? "color-mix(in oklab, var(--void) 82%, transparent)" : "transparent",
        backdropFilter: stuck ? "blur(14px)" : "none",
        borderBottom: stuck ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[92rem] items-center justify-between px-6 py-5 lg:px-12"
      >
        <a href="#home" className="text-lg font-semibold tracking-[0.42em] uppercase">
          Ascend
        </a>

        <ul className="hidden items-center gap-9 text-[0.72rem] font-medium tracking-[0.16em] uppercase lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link-quiet">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#assessment" className="btn-ascend hidden !px-6 !py-3 lg:inline-flex">
            Start Your Ascension
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className="block h-px w-6 bg-foreground transition-transform duration-500"
              style={{ transform: open ? "translateY(3px) rotate(45deg)" : "none" }}
            />
            <span
              className="block h-px w-6 bg-foreground transition-transform duration-500"
              style={{ transform: open ? "translateY(-3px) rotate(-45deg)" : "none" }}
            />
          </button>
        </div>
      </nav>

      <div
        className="overflow-hidden border-t border-border/60 transition-all duration-500 lg:hidden"
        style={{ maxHeight: open ? 460 : 0, opacity: open ? 1 : 0 }}
      >
        <ul className="space-y-1 px-6 pt-4 pb-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm tracking-[0.16em] uppercase link-quiet"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a href="#assessment" onClick={() => setOpen(false)} className="btn-ascend w-full">
              Start Your Ascension
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
