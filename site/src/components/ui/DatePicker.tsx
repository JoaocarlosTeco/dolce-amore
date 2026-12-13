"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

type Props = { id: string; name: string; className?: string };

const MONTHS = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];
const WEEK = [
  ["D", "domingo"],
  ["S", "segunda"],
  ["T", "terça"],
  ["Q", "quarta"],
  ["Q", "quinta"],
  ["S", "sexta"],
  ["S", "sábado"],
];

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const sameDay = (a: Date, b: Date) => iso(a) === iso(b);
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), last));
};
const today = () => {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
};
const label = (d: Date) =>
  `${d.getDate()} de ${MONTHS[d.getMonth()]} de ${d.getFullYear()}`;

/**
 * Calendário no estilo do site, no lugar do input type="date" (que abre o
 * seletor do sistema e mostra "dd/mm/aaaa"). Datas passadas ficam desativadas.
 * Teclado: setas mudam o dia, PageUp/PageDown o mês, Home/End a semana,
 * Enter escolhe e Esc fecha.
 */
export function DatePicker({ id, name, className = "" }: Props) {
  const gridId = useId();
  const [value, setValue] = useState<Date | null>(null);
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  // o calendário só é montado no navegador, ao abrir: no build ele sairia com o mês do dia da publicação
  const [ready, setReady] = useState(false);
  const [focus, setFocus] = useState<Date>(today);
  const button = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const min = today();

  function show() {
    const r = button.current?.getBoundingClientRect();
    if (r) {
      const below = window.innerHeight - r.bottom;
      // 88px: o cabeçalho fixo cobre o topo da tela
      setUp(below < 400 && r.top - 88 >= 400);
    }
    setFocus(value ?? today());
    setReady(true);
    setOpen(true);
  }

  function close(returnFocus = true) {
    setOpen(false);
    if (returnFocus) button.current?.focus();
  }

  function choose(d: Date) {
    setValue(d);
    close();
  }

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

  // o foco acompanha o dia ativo dentro do calendário
  useEffect(() => {
    if (open)
      grid.current
        ?.querySelector<HTMLButtonElement>(`[data-day="${iso(focus)}"]`)
        ?.focus({ preventScroll: true });
  }, [open, focus]);

  // se não coube nem embaixo nem em cima, rola a página até o calendário aparecer inteiro
  useEffect(() => {
    if (open && ready) pop.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [open, ready]);

  function move(d: Date) {
    setFocus(d < min ? min : d);
  }

  function onGridKey(e: React.KeyboardEvent) {
    const keys: Record<string, () => void> = {
      ArrowLeft: () => move(addDays(focus, -1)),
      ArrowRight: () => move(addDays(focus, 1)),
      ArrowUp: () => move(addDays(focus, -7)),
      ArrowDown: () => move(addDays(focus, 7)),
      PageUp: () => move(addMonths(focus, -1)),
      PageDown: () => move(addMonths(focus, 1)),
      Home: () => move(addDays(focus, -focus.getDay())),
      End: () => move(addDays(focus, 6 - focus.getDay())),
      Escape: () => close(),
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
    }
  }

  // semanas do mês em foco, começando no domingo
  const first = new Date(focus.getFullYear(), focus.getMonth(), 1);
  const start = addDays(first, -first.getDay());
  const lastDay = new Date(focus.getFullYear(), focus.getMonth() + 1, 0);
  const weeks = Math.ceil((first.getDay() + lastDay.getDate()) / 7);
  const days = Array.from({ length: weeks * 7 }, (_, i) => addDays(start, i));
  const canGoBack =
    addMonths(first, -1) >= new Date(min.getFullYear(), min.getMonth(), 1);
  const title = `${MONTHS[focus.getMonth()]} de ${focus.getFullYear()}`;

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={(e) => e.key === "Escape" && open && close()}
    >
      <input type="hidden" name={name} value={value ? iso(value) : ""} />
      <button
        ref={button}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={gridId}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={(e) => {
          if (!open && e.key === "ArrowDown") {
            e.preventDefault();
            show();
          }
        }}
        className={`flex items-center justify-between gap-3 text-left ${className}`}
      >
        <span className={value ? "" : "text-marfim/45"}>
          {value ? label(value) : "Escolher data"}
        </span>
        <CalendarDays
          aria-hidden
          strokeWidth={1.25}
          className="size-5 shrink-0 text-champanhe"
        />
      </button>

      <div
        id={gridId}
        ref={pop}
        role="dialog"
        aria-modal="false"
        aria-label="Escolher a data do evento"
        className={`absolute right-0 z-30 w-[min(20rem,calc(100vw-2.5rem))] border border-marfim/15 bg-noite p-4 text-marfim shadow-[0_24px_48px_-16px_rgb(0_0_0/0.6)] transition-[opacity,transform] duration-200 ease-out sm:left-0 sm:right-auto ${
          up ? "bottom-full mb-2 origin-bottom" : "top-full mt-2 origin-top"
        } ${open ? "visible scale-y-100 opacity-100" : `invisible scale-y-95 opacity-0 ${up ? "translate-y-1" : "-translate-y-1"}`}`}
      >
        {ready ? (
          <>
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setFocus(addMonths(focus, -1))}
                disabled={!canGoBack}
                aria-label="Mês anterior"
                className="grid size-9 place-items-center text-champanhe transition-colors hover:bg-marfim/10 disabled:opacity-25 disabled:hover:bg-transparent"
              >
                <ChevronLeft
                  aria-hidden
                  strokeWidth={1.25}
                  className="size-5"
                />
              </button>
              <p
                aria-live="polite"
                className="font-display text-[1.25rem] first-letter:uppercase"
              >
                {title}
              </p>
              <button
                type="button"
                onClick={() => setFocus(addMonths(focus, 1))}
                aria-label="Próximo mês"
                className="grid size-9 place-items-center text-champanhe transition-colors hover:bg-marfim/10"
              >
                <ChevronRight
                  aria-hidden
                  strokeWidth={1.25}
                  className="size-5"
                />
              </button>
            </div>

            <div
              ref={grid}
              role="grid"
              aria-label={title}
              onKeyDown={onGridKey}
            >
              <div role="row" className="grid grid-cols-7">
                {WEEK.map(([short, full]) => (
                  <span
                    key={full}
                    role="columnheader"
                    aria-label={full}
                    className="pb-2 text-center text-[0.8125rem] text-champanhe/70"
                  >
                    {short}
                  </span>
                ))}
              </div>
              {Array.from({ length: weeks }, (_, w) => (
                <div role="row" key={w} className="grid grid-cols-7">
                  {days.slice(w * 7, w * 7 + 7).map((d) => {
                    const outside = d.getMonth() !== focus.getMonth();
                    const past = d < min;
                    const selected = value ? sameDay(d, value) : false;
                    const isToday = sameDay(d, min);
                    return (
                      <span
                        role="gridcell"
                        key={iso(d)}
                        aria-selected={selected}
                      >
                        <button
                          type="button"
                          data-day={iso(d)}
                          tabIndex={sameDay(d, focus) ? 0 : -1}
                          disabled={past}
                          aria-label={label(d)}
                          aria-current={isToday ? "date" : undefined}
                          onClick={() => choose(d)}
                          className={`relative mx-auto grid size-10 place-items-center text-[0.9375rem] transition-colors focus-visible:outline-offset-0 ${
                            selected
                              ? "bg-marfim text-noite"
                              : past
                                ? "text-marfim/20"
                                : outside
                                  ? "text-marfim/40 hover:bg-marfim/10"
                                  : "text-marfim hover:bg-marfim/10"
                          }`}
                        >
                          {d.getDate()}
                          {isToday && !selected ? (
                            <span
                              aria-hidden
                              className="absolute bottom-1.5 size-1 rounded-full bg-champanhe"
                            />
                          ) : null}
                        </button>
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="mt-3 flex justify-between border-t border-marfim/10 pt-3 text-[0.875rem]">
              <button
                type="button"
                onClick={() => choose(today())}
                className="text-champanhe hover:text-marfim"
              >
                Hoje
              </button>
              <button
                type="button"
                onClick={() => {
                  setValue(null);
                  close();
                }}
                className="text-marfim/60 hover:text-marfim"
              >
                Ainda não sei a data
              </button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
