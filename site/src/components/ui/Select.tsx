"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

type Props = {
  id: string;
  name: string;
  options: string[];
  defaultValue?: string;
  className?: string;
};

/**
 * Lista de escolha no estilo do site, no lugar do select nativo (que abre uma
 * lista branca do sistema). Segue o padrão de combobox só de leitura da WAI-ARIA:
 * setas, Home/End, Enter/Espaço, Esc e busca pela primeira letra.
 */
export function Select({ id, name, options, defaultValue, className = "" }: Props) {
  const listId = useId();
  const [value, setValue] = useState(defaultValue ?? options[0]);
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [active, setActive] = useState(() => Math.max(0, options.indexOf(value)));
  const button = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });

  function show() {
    // abre para cima quando não cabe embaixo (formulário no fim da tela, celular)
    const r = button.current?.getBoundingClientRect();
    if (r) {
      const below = window.innerHeight - r.bottom;
      // 88px: o cabeçalho fixo cobre o topo da tela
      setUp(below < 340 && r.top - 88 >= 340);
    }
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  }

  function choose(i: number) {
    setValue(options[i]);
    setOpen(false);
    button.current?.focus();
  }

  // fecha ao clicar fora
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // se a lista não coube na tela, rola a página até ela aparecer inteira
  useEffect(() => {
    if (open) list.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [open]);

  // mantém a opção ativa visível quando a lista rola
  useEffect(() => {
    const ul = list.current;
    const el = ul?.children[active] as HTMLElement | undefined;
    if (!open || !ul || !el) return;
    // rola só a lista, sem mexer na página
    if (el.offsetTop < ul.scrollTop) ul.scrollTop = el.offsetTop;
    else if (el.offsetTop + el.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = el.offsetTop + el.offsetHeight - ul.clientHeight;
  }, [open, active]);

  function onKeyDown(e: React.KeyboardEvent) {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown": e.preventDefault(); setActive((a) => Math.min(last, a + 1)); return;
      case "ArrowUp": e.preventDefault(); setActive((a) => Math.max(0, a - 1)); return;
      case "Home": e.preventDefault(); setActive(0); return;
      case "End": e.preventDefault(); setActive(last); return;
      case "Enter": case " ": e.preventDefault(); choose(active); return;
      case "Escape": e.preventDefault(); setOpen(false); return;
      case "Tab": setOpen(false); return;
    }
    if (e.key.length === 1) {
      const now = Date.now();
      const t = typed.current;
      t.text = now - t.at > 700 ? e.key.toLowerCase() : t.text + e.key.toLowerCase();
      t.at = now;
      const i = options.findIndex((o) => o.toLowerCase().startsWith(t.text));
      if (i >= 0) setActive(i);
    }
  }

  return (
    <div ref={root} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        ref={button}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`flex items-center justify-between gap-3 text-left ${className}`}
      >
        <span className="truncate">{value}</span>
        <ChevronDown
          aria-hidden
          strokeWidth={1.25}
          className={`size-5 shrink-0 text-champanhe transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <ul
        ref={list}
        id={listId}
        role="listbox"
        aria-labelledby={`${id}-label`}
        tabIndex={-1}
        className={`absolute left-0 z-30 w-max ${up ? "bottom-full mb-2 origin-bottom" : "top-full mt-2 origin-top"} min-w-full max-w-[min(22rem,calc(100vw-2.5rem))] max-h-80 overflow-y-auto overscroll-contain border border-marfim/15 bg-noite py-2 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.6)] transition-[opacity,transform] duration-200 ease-out ${
          open ? "visible scale-y-100 opacity-100" : `invisible scale-y-95 opacity-0 ${up ? "translate-y-1" : "-translate-y-1"}`
        }`}
      >
        {options.map((o, i) => (
          <li
            key={o}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={o === value}
            onPointerEnter={() => setActive(i)}
            onClick={() => choose(i)}
            className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-[1.0625rem] transition-colors ${
              i === active ? "bg-marfim/10 text-marfim" : "text-marfim/80"
            }`}
          >
            {o}
            {o === value ? <Check aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-champanhe" /> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
