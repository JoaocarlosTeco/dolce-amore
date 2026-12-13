import type { Media } from "@/content/types";

type Props = {
  media: Media;
  sizes: string;
  className?: string;
  imgClassName?: string;
  /** Imagem principal da página: carrega antes e sem lazy loading. */
  priority?: boolean;
  /** Esconde o selo de provisória (quando a seção já sinaliza de outro jeito). */
  hideTag?: boolean;
  tagClassName?: string;
};

export function Photo({ media, sizes, className = "", imgClassName = "", priority, hideTag, tagClassName = "top-3 left-3" }: Props) {
  return (
    <div className={`relative overflow-hidden bg-champanhe ${className}`}>
      <picture>
        {media.sources.map((s) => (
          <source key={s.type} type={s.type} srcSet={s.srcSet} sizes={sizes} />
        ))}
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
          style={media.blur ? { backgroundImage: `url(${media.blur})`, backgroundSize: "cover" } : undefined}
        />
      </picture>
      {media.provisional && !hideTag ? (
        <span className={`pointer-events-none absolute ${tagClassName} rounded-full bg-noite/70 px-2.5 py-0.5 font-display text-[0.8125rem] leading-5 text-marfim italic`}>
          foto provisória
        </span>
      ) : null}
    </div>
  );
}
