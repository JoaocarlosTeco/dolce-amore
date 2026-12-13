"use client";

import { useSyncExternalStore } from "react";
import { Photo } from "@/components/ui/Photo";
import type { SiteContent } from "@/content/types";

type Props = Pick<SiteContent["hero"], "media" | "video">;

const REDUCE = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function canAnimate() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !window.matchMedia(REDUCE).matches && !conn?.saveData;
}

/**
 * Foto de abertura. Se houver vídeo curto, ele entra por cima da foto só quando:
 * o navegador não pede economia de dados e o sistema não pede menos movimento.
 */
export function HeroMedia({ media, video }: Props) {
  const motionOk = useSyncExternalStore(subscribeMotion, canAnimate, () => false);
  const playVideo = Boolean(video) && motionOk;

  return (
    <div className="anim-settle absolute inset-0">
      <Photo media={media} sizes="(min-width: 1024px) 60vw, 100vw" priority className="h-full w-full bg-noite" tagClassName="right-4 bottom-4 lg:right-6 lg:bottom-6" />
      {video && playVideo ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={media.src}
          aria-hidden
        >
          {video.webm ? <source src={video.webm} type="video/webm" /> : null}
          {video.mp4 ? <source src={video.mp4} type="video/mp4" /> : null}
        </video>
      ) : null}
    </div>
  );
}
