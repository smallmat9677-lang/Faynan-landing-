/** Running text. The {braced} words carry the point and are set in the section's own colour. */
export function Keyed({ text }: { text: string }) {
  return text
    .split(/(\{[^}]*\})/)
    .filter(Boolean)
    .map((part, key) =>
      part.startsWith("{") ? (
        <span key={key} className="key">
          {part.slice(1, -1)}
        </span>
      ) : (
        part
      ),
    );
}

/** The same text without its marks, for search engines. */
export const plain = (text: string) => text.replace(/[{}]/g, "");
