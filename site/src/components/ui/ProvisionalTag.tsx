type Props = { children?: React.ReactNode; className?: string };

/** Selo para conteúdo provisório (imagem ou texto que ainda será substituído). */
export function ProvisionalTag({ children = "provisório", className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-current/30 px-2.5 py-0.5 font-display text-[0.8125rem] leading-5 italic ${className}`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current opacity-60" />
      {children}
    </span>
  );
}
