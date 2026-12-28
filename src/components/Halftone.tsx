const ROWS = 11;
const STEP = 16;

/**
 * An edge between two sections that dissolves into dots or pixels, like the pictures in
 * the company profile. Takes the colour of the section it belongs to and hangs above it.
 */
export function Halftone({ id, shape = "dot" }: { id: string; shape?: "dot" | "pixel" }) {
  const wide = shape === "dot" ? 2 : 12;
  const cells = Array.from({ length: ROWS * wide }, (_, i) => {
    const row = Math.floor(i / wide);
    const column = i % wide;
    const part = (row + 1) / (ROWS + 1);
    if (shape === "dot") {
      if ((row + column) % 2) return null;
      return (
        <circle key={i} cx={(column + 0.5) * STEP} cy={(row + 0.5) * STEP} r={(part ** 1.1 * STEP * 0.8).toFixed(1)} />
      );
    }
    // Pixels do not shrink: they get rarer.
    const chance = Math.abs(Math.sin(column * 12.9898 + row * 78.233) * 43758.5453) % 1;
    return chance < part ** 1.6 ? (
      <rect key={i} x={column * STEP} y={row * STEP} width={STEP + 0.3} height={STEP + 0.3} />
    ) : null;
  });
  return (
    <svg className="halftone" aria-hidden="true" height={ROWS * STEP}>
      <pattern id={id} width={wide * STEP} height={ROWS * STEP} patternUnits="userSpaceOnUse">
        {cells}
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
