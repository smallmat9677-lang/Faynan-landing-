/** Sets the {braced} words of a headline in the serif, as the company profile does. */
export function Mixed({ text }: { text: string }) {
  return text
    .split(/(\{[^}]*\})/)
    .filter(Boolean)
    .map((part, i) =>
      part.startsWith("{") ? (
        <span key={i} className="serif">
          {part.slice(1, -1)}
        </span>
      ) : (
        part
      ),
    );
}
