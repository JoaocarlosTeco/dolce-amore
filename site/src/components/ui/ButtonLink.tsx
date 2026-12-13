import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

/** Chamada principal: moldura fina que se preenche no hover. */
export function ButtonLink({ href, children, tone = "dark", className = "" }: Props) {
  const palette =
    tone === "light"
      ? "border-marfim/70 text-marfim hover:bg-marfim hover:text-noite"
      : "border-vinho/70 text-vinho hover:bg-vinho hover:text-marfim";
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center gap-3 border px-6 py-3 text-[1.0625rem] tracking-[0.01em] transition-colors duration-500 ease-(--ease-out-soft) ${palette} ${className}`}
    >
      {children}
      <ArrowRight aria-hidden strokeWidth={1.25} className="size-4 transition-transform duration-500 ease-(--ease-out-soft) group-hover:translate-x-1" />
    </Link>
  );
}
