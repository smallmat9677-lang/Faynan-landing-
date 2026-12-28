import type { CSSProperties } from "react";

/**
 * A headline. The {braced} words are set in the serif, as in the company profile,
 * and every word is its own element so that the words can come into focus in turn.
 */
export function Mixed({ text }: { text: string }) {
  let index = 0;
  const words = (part: string) =>
    part.split(/(\s+)/).map((word) => {
      if (!word.trim()) return word;
      const i = index++;
      return (
        <span key={i} className="word" style={{ "--i": i } as CSSProperties}>
          {word}
        </span>
      );
    });

  return text
    .split(/(\{[^}]*\})/)
    .filter(Boolean)
    .map((part, key) =>
      part.startsWith("{") ? (
        <span key={key} className="serif">
          {words(part.slice(1, -1))}
        </span>
      ) : (
        <span key={key}>{words(part)}</span>
      ),
    );
}
