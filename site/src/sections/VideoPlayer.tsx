"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { Video } from "@/content/types";

/**
 * Capa própria + YouTube só depois do clique (youtube-nocookie).
 * Nada do player é baixado antes de a pessoa pedir.
 */
export function VideoPlayer({ video, sizes, featured }: { video: Video; sizes: string; featured?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const ready = Boolean(video.youtubeId);

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden bg-noite">
        {playing && video.youtubeId ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            disabled={!ready}
            onClick={() => setPlaying(true)}
            aria-label={ready ? `Assistir: ${video.title}` : `${video.title}: vídeo em breve`}
            className="group absolute inset-0 block h-full w-full disabled:cursor-default"
          >
            <Photo media={video.thumbnail} sizes={sizes} className="h-full w-full" hideTag imgClassName="transition-transform duration-[1.4s] ease-(--ease-out-soft) group-enabled:group-hover:scale-[1.03]" />
            <span aria-hidden className="absolute inset-0 bg-noite/25 transition-colors duration-500 group-enabled:group-hover:bg-noite/10" />
            <span
              aria-hidden
              className={`absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-marfim/70 text-marfim backdrop-blur-[1px] transition-transform duration-500 group-enabled:group-hover:scale-105 ${featured ? "size-24" : "size-16"}`}
            >
              {ready ? (
                <Play strokeWidth={1} className={`${featured ? "size-7" : "size-5"} ml-1`} />
              ) : (
                <span className="font-display text-[0.95rem] italic">em breve</span>
              )}
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-4">
        <span className={featured ? "font-display text-[1.75rem]" : "font-display text-[1.375rem]"}>{video.title}</span>
        {!ready ? <span className="text-[0.9375rem] text-champanhe/70 italic">em preparação</span> : null}
      </figcaption>
    </figure>
  );
}
