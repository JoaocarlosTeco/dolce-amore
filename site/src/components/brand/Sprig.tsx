import { sprig } from "./paths";

export function Sprig({ className }: { className?: string }) {
  return (
    <svg viewBox={sprig.viewBox} className={className} aria-hidden>
      <path d={sprig.d} fill="currentColor" />
    </svg>
  );
}
