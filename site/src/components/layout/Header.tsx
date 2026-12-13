"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Monogram } from "../brand/Monogram";
import { nav } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // texto claro enquanto o cabeçalho estiver sobre uma seção escura no topo da página
  const [overDark, setOverDark] = useState(pathname === "/");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const check = () => {
      onScroll();
      const first = document.querySelector("#conteudo > section");
      setOverDark(Boolean(first?.classList.contains("dark-section")));
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // fecha o menu ao trocar de página
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const light = overDark && !scrolled && !open;
  const solid = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color] duration-500 ${
        solid ? "border-b border-vinho/10 bg-marfim/92 text-tinta backdrop-blur-[2px]" : "border-b border-transparent"
      } ${open ? "bg-noite" : ""} ${light || open ? "dark-section text-marfim" : "text-tinta"}`}
    >
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-marfim focus:px-4 focus:py-2 focus:text-tinta">
        Pular para o conteúdo
      </a>
      <div className="shell grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center md:h-20">
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-7 text-[1.0625rem]">
            {nav.slice(0, 4).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="opacity-85 transition-opacity hover:opacity-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-completo"
          className="-ml-2 flex min-h-11 items-center gap-3 justify-self-start px-2 text-[1.0625rem] lg:hidden"
        >
          <span aria-hidden className="relative block h-3 w-6">
            <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px bg-current transition-all duration-500 ${open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"}`} />
          </span>
          {open ? "Fechar" : "Menu"}
        </button>

        <Link href="/" aria-label="Grupo Dolce Amore, página inicial" className="justify-self-center">
          <Monogram className="h-9 w-auto md:h-10" />
        </Link>

        <Link
          href="/contato/"
          className="justify-self-end border-b border-current/40 pb-0.5 text-[1.0625rem] transition-colors hover:border-current"
        >
          <span className="hidden sm:inline">Solicitar orçamento</span>
          <span className="sm:hidden">Orçamento</span>
        </Link>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-completo"
            className="dark-section fixed inset-0 top-[4.5rem] z-30 flex flex-col justify-between overflow-y-auto bg-noite px-[clamp(1.25rem,5vw,4.5rem)] pt-10 pb-10 text-marfim md:top-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease }}
          >
            <nav aria-label="Menu">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease, delay: 0.06 * i }}
                  >
                    <Link href={item.href} onClick={() => setOpen(false)} className="font-display text-[clamp(2.5rem,11vw,4.5rem)] leading-[1.12] italic">
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <p className="mt-10 text-champanhe">Aracaju, Sergipe · @grupodolceamore</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
