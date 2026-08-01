const columns = [
  { title: "Train", links: ["Programs", "Journey", "Coaches"] },
  { title: "Visit", links: ["Facilities", "Recovery", "Community"] },
  { title: "Join", links: ["Membership", "Free Trial", "Contact"] },
];

export function Footer() {
  return (
    <footer className="bg-void">
      <div className="mx-auto max-w-[92rem] px-6 py-20 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-lg font-semibold tracking-[0.42em] uppercase">Ascend</p>
            <p className="mt-6 max-w-sm text-2xl leading-snug text-muted-foreground">
              &ldquo;Discipline compounds.&rdquo;
            </p>
            <address className="mt-10 text-sm leading-relaxed text-muted-foreground not-italic">
              Assagao, North Goa 403507
              <br />
              Open daily, 5 am – 11 pm
              <br />
              <a href="mailto:begin@ascend.fit" className="link-quiet">
                begin@ascend.fit
              </a>
            </address>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="eyebrow">{column.title}</p>
                <ul className="mt-5 space-y-3 text-sm">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#home" className="link-quiet">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="hairline mt-20 flex flex-col gap-3 pt-8 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} ASCEND Performance Center, Goa.</p>
          <p>Become Stronger Than Yesterday.</p>
        </div>
      </div>
    </footer>
  );
}
