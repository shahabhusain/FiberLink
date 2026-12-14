export function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="fiber-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:py-20">
        {eyebrow ? <p className="text-sm font-semibold text-[#0066FF]">{eyebrow}</p> : null}
        <h1 className="mt-3 max-w-3xl text-4xl text-balance sm:text-5xl">{title}</h1>
        {subtitle ? <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">{subtitle}</p> : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
