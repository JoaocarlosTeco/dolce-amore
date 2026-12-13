"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { GalleryItem } from "@/content/types";

// Três colunas de larguras e alturas de partida diferentes: composição de revista.
const COLUMNS = [
  "md:w-[38%]",
  "md:w-[30%] md:mt-32",
  "md:w-[24%] md:mt-12",
];

// Cada foto vai para a coluna que está mais curta, considerando a largura de cada coluna.
const WEIGHTS = [0.38, 0.3, 0.24];
const OFFSETS = [0, 0.32, 0.12];

function distribute(items: GalleryItem[], n: number) {
  const cols: { item: GalleryItem; index: number }[][] = Array.from({ length: n }, () => []);
  const heights = OFFSETS.slice(0, n);
  items.forEach((item, index) => {
    const c = heights.indexOf(Math.min(...heights));
    cols[c].push({ item, index });
    heights[c] += WEIGHTS[c] * (item.photo.height / item.photo.width) + 0.04;
  });
  return cols;
}

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const [dir, setDir] = useState(1);

  const trigger = useRef<HTMLElement | null>(null);

  const open = (i: number) => {
    trigger.current = document.activeElement as HTMLElement | null;
    setCurrent(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback(
    (delta: number) => {
      setDir(delta);
      setCurrent((c) => (c === null ? c : (c + delta + items.length) % items.length));
    },
    [items.length],
  );

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      setCurrent(null);
      trigger.current?.focus({ preventScroll: true });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    d.addEventListener("close", onClose);
    d.addEventListener("keydown", onKey);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const item = current === null ? null : items[current];

  return (
    <>
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        {distribute(items, COLUMNS.length).map((col, c) => (
          <ul key={c} className={`flex flex-col gap-6 md:gap-[clamp(1.5rem,2.6vw,2.75rem)] ${COLUMNS[c]}`}>
            {col.map(({ item, index }) => (
              <li key={index}>
                <button
                  type="button"
                  onClick={() => open(index)}
                  className="group block w-full text-left"
                >
                  <span className="sr-only">Ampliar: </span>
                  <Photo
                    media={item.photo}
                    sizes="(min-width: 768px) 38vw, 100vw"
                    className="w-full"
                    imgClassName="transition-transform duration-[1.4s] ease-(--ease-out-soft) group-hover:scale-[1.03]"
                  />
                  {item.caption ? <span className="mt-3 block text-[1rem] text-suave italic">{item.caption}</span> : null}
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Galeria ampliada"
        className="dark-section m-0 h-dvh max-h-none w-screen max-w-none bg-noite/97 p-0 text-marfim backdrop:bg-noite/80"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {item ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4 md:px-8">
              <p className="text-champanhe/80" aria-live="polite">
                {current! + 1} / {items.length}
              </p>
              <button type="button" onClick={close} className="flex min-h-11 items-center gap-2 px-2" autoFocus>
                Fechar <X aria-hidden strokeWidth={1.25} className="size-5" />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-24">
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.figure
                  key={current}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full max-h-full flex-col items-center justify-center"
                >
                  <Photo
                    media={item.photo}
                    sizes="100vw"
                    className="max-h-full bg-transparent"
                    imgClassName="max-h-[calc(100dvh-9rem)] w-auto object-contain"
                  />
                  {item.caption ? <figcaption className="mt-4 text-champanhe italic">{item.caption}</figcaption> : null}
                </motion.figure>
              </AnimatePresence>
              {items.length > 1 ? (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label="Imagem anterior" className="absolute left-2 grid size-12 place-items-center rounded-full border border-marfim/30 bg-noite/60 md:left-6">
                    <ChevronLeft aria-hidden strokeWidth={1.25} />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Próxima imagem" className="absolute right-2 grid size-12 place-items-center rounded-full border border-marfim/30 bg-noite/60 md:right-6">
                    <ChevronRight aria-hidden strokeWidth={1.25} />
                  </button>
                </>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
