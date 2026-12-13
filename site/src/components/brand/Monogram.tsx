import { monogram, monogramSmall } from "./paths";

type Props = {
  className?: string;
  /** Usa o desenho de tamanho pequeno (filetes reforçados) abaixo de ~48px. */
  small?: boolean;
  title?: string;
};

export function Monogram({ className, small, title }: Props) {
  const art = small ? monogramSmall : monogram;
  return (
    <svg viewBox={art.viewBox} className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path d={art.d} fill="currentColor" />
    </svg>
  );
}
