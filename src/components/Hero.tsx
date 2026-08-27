export function Hero() {
  return (
    <main className="relative z-10 px-6 pt-[19vh] md:px-10 md:pt-[21vh]">
      <p className="motion-safe:animate-rise font-mono text-[10px] uppercase tracking-[0.34em] text-muted-foreground md:text-[11px]">
        ( Experimental digital studio )
      </p>

      <h1 className="motion-safe:animate-rise mt-7 font-sans text-[clamp(3rem,8.4vw,8rem)] leading-[0.94] font-extralight tracking-[-0.035em] text-foreground [animation-delay:120ms]">
        Living pixels,
        <br />
        designed systems.
      </h1>

      <div className="motion-safe:animate-rise mt-11 [animation-delay:240ms]">
        <a
          href="mailto:hello@nullfield.studio"
          className="group inline-flex items-center gap-3 border border-foreground bg-background px-5 py-3 font-mono text-[10px] uppercase tracking-[0.26em] text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background md:text-[11px]"
        >
          Start a project
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      </div>
    </main>
  );
}
