import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import type { Video } from "@/content/types";
import { VideoPlayer } from "./VideoPlayer";

export function Videos({ videos }: { videos: Video[] }) {
  if (videos.length === 0) return null;
  const [main, ...rest] = videos;
  const anyReady = videos.some((v) => v.youtubeId);
  return (
    <section id="videos" aria-labelledby="videos-titulo" className="dark-section bg-noite py-28 text-marfim md:py-40">
      <div className="shell">
        <div className="mb-16 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
          <SectionHeading
            id="videos-titulo"
            marking="dal vivo"
            meaning="ao vivo"
            title={<>Para ver <em>e ouvir</em></>}
            className="md:col-span-7"
          />
          <Reveal delay={0.1} className="text-champanhe/85 md:col-span-4 md:col-start-9">
            <p>
              {anyReady
                ? "Trechos de apresentações. Os vídeos só carregam quando você der o play."
                : "Os primeiros vídeos de apresentações estão sendo preparados e vão aparecer aqui."}
            </p>
          </Reveal>
        </div>
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-8">
            <VideoPlayer video={main} sizes="(min-width: 768px) 64vw, 100vw" featured />
          </Reveal>
          <div className="grid gap-12 md:col-span-4 md:content-start md:gap-10">
            {rest.map((v, i) => (
              <Reveal key={v.id} delay={0.1 * (i + 1)}>
                <VideoPlayer video={v} sizes="(min-width: 768px) 32vw, 100vw" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
