import Image, { type StaticImageData } from "next/image";
import { LivingArt } from "./living/LivingArt";
import { LIVES } from "./living/lives";

type Props = {
  src: StaticImageData;
  /** Used instead of `src` on narrow screens. */
  portrait?: StaticImageData;
  /** How the artwork moves. Without it, it is a still picture. */
  life?: keyof typeof LIVES;
  className?: string;
  sizes?: string;
  eager?: boolean;
};

/** Decorative artwork that fills its positioned parent. Mirrors itself in right-to-left layouts. */
export function Scene({ src, portrait, life, className = "", sizes = "100vw", eager }: Props) {
  const loading = eager && !portrait ? ("eager" as const) : undefined;
  const fetchPriority = eager ? ("high" as const) : undefined;
  return (
    <div className={`scene ${className}`} aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        placeholder="blur"
        className={portrait ? "only-wide" : undefined}
        loading={loading}
        fetchPriority={fetchPriority}
      />
      {portrait && (
        <Image
          src={portrait}
          alt=""
          fill
          sizes={sizes}
          placeholder="blur"
          className="only-narrow"
          fetchPriority={fetchPriority}
        />
      )}
      {life && <LivingArt {...LIVES[life]} />}
    </div>
  );
}
