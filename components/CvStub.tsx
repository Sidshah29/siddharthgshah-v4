import { identity } from "@/lib/identity";

/**
 * The CV as a tear-off counterfoil. A plain link, so it works without JavaScript.
 * `stub` runs down the side of the note on wide screens; `ticket` spans phones.
 */
export function CvStub({ variant }: { variant: "stub" | "ticket" }) {
  return (
    <a
      href={identity.cv.href}
      target="_blank"
      rel="noopener"
      className={`cv-stub cv-stub--${variant}`}
    >
      <span className="cv-stub-title">{identity.cv.title}</span>
      <span className="cv-stub-detail">{identity.cv.detail}</span>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="cv-stub-arrow">
        <path
          d="M7 17 17 7M9 7h8v8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="square"
        />
      </svg>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
