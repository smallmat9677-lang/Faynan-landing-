import Image, { type StaticImageData } from "next/image";

type Props = {
  src: StaticImageData;
  /** Used instead of `src` on narrow screens. */
  portrait?: StaticImageData;
  className?: string;
  sizes?: string;
  eager?: boolean;
};

/** Decorative artwork that fills its positioned parent. Mirrors itself in right-to-left layouts. */
export function Scene({ src, portrait, className = "", sizes = "100vw", eager }: Props) {
  const loading = eager && !portrait ? { loading: "eager" as const, fetchPriority: "high" as const } : {};
  return (
    <div className={`scene ${className}`} aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        placeholder="blur"
        className={portrait ? "only-wide" : undefined}
        fetchPriority={eager ? "high" : undefined}
        {...loading}
      />
      {portrait && (
        <Image
          src={portrait}
          alt=""
          fill
          sizes={sizes}
          placeholder="blur"
          className="only-narrow"
          fetchPriority={eager ? "high" : undefined}
        />
      )}
    </div>
  );
}
