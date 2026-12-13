import { wordmark } from "./paths";

type Props = { className?: string; grupoClassName?: string; title?: string };

export function Wordmark({ className, grupoClassName, title = "Grupo Dolce Amore" }: Props) {
  return (
    <svg viewBox={wordmark.viewBox} className={className} role="img">
      <title>{title}</title>
      <path d={wordmark.grupo} fill="currentColor" className={grupoClassName} />
      <path d={wordmark.name} fill="currentColor" />
    </svg>
  );
}
