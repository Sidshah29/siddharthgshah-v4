import { createHash } from "node:crypto";
import { specFromDigest, wavePath } from "@/lib/print/guilloche";

/**
 * Decorative guilloché rosette, rendered on the server. The lines draw once and
 * the rosette then turns very slowly: the page's only ambient motion.
 */
export function Rosette({ seed, className = "" }: { seed: string; className?: string }) {
  const digest = createHash("sha256").update(seed).digest("hex");
  const { rings } = specFromDigest(digest);
  const id = `r${digest.slice(0, 8)}`;

  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      focusable="false"
      className={`rosette ${className}`}
    >
      <defs>
        {rings.map((ring, i) => (
          <path
            key={i}
            id={`${id}-${i}`}
            pathLength={1}
            d={wavePath(200, ring.radius, ring.amplitude, ring.petals)}
          />
        ))}
      </defs>
      {rings.map((ring, i) => (
        <g key={i} className={`rosette-ring rosette-ring-${i}`}>
          {Array.from({ length: ring.copies }, (_, k) => (
            <use
              key={k}
              href={`#${id}-${i}`}
              transform={`rotate(${(k * 360) / (ring.petals * ring.copies)} 200 200)`}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
