function Line({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className ?? ""}`}>
      <span className="anim-rise block" style={{ animationDelay: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}

/** "Grupo Dolce Amore" em escala de cartaz: o romano firme e o itálico em gesto. */
export function HeroTitle() {
  return (
    <h1 className="relative z-10">
      <Line delay={0.1} className="mb-3 font-display text-[clamp(1.25rem,2vw,1.625rem)] text-champanhe italic md:mb-5">
        Grupo
      </Line>{" "}
      <Line delay={0.22} className="display-xl">
        Dolce
      </Line>{" "}
      <Line delay={0.36} className="display-xl pl-[0.9em] italic md:pl-[1.6em]">
        Amore
      </Line>
    </h1>
  );
}
