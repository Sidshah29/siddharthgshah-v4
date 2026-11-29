// Guilloché geometry, the interlaced linework printed on banknotes and certificates.
// Each rosette is seeded from a hash of the text it accompanies, so the pattern
// changes when the text does.

const TAU = Math.PI * 2;

function round(n: number): number {
  return Math.round(n * 10) / 10;
}

/** A circle whose radius oscillates `petals` times per turn: r(t) = base + amp·sin(petals·t). */
export function wavePath(
  centre: number,
  base: number,
  amplitude: number,
  petals: number,
  steps = petals * 24,
): string {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * TAU;
    const r = base + amplitude * Math.sin(petals * t);
    const x = round(centre + r * Math.cos(t));
    const y = round(centre + r * Math.sin(t));
    d += `${i === 0 ? "M" : "L"}${x} ${y}`;
  }
  return `${d}Z`;
}

export type RosetteSpec = {
  rings: { radius: number; amplitude: number; petals: number; copies: number }[];
};

/** Derives a rosette from a hexadecimal digest. Deterministic: same text, same pattern. */
export function specFromDigest(hex: string): RosetteSpec {
  const byte = (i: number) => parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  const petals = 14 + (byte(0) % 9);
  return {
    rings: [
      { radius: 178, amplitude: 12 + (byte(1) % 6), petals: petals * 2, copies: 6 },
      { radius: 140, amplitude: 20 + (byte(2) % 10), petals, copies: 10 },
      { radius: 84, amplitude: 22 + (byte(3) % 8), petals: 7 + (byte(4) % 5), copies: 8 },
    ],
  };
}
