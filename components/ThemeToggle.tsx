"use client";

import { useSyncExternalStore } from "react";

const DARK = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(DARK);
  query.addEventListener("change", onChange);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => {
    query.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

function isUv() {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === "uv" : window.matchMedia(DARK).matches;
}

/** Switches between Daylight and Ultraviolet. Hidden without JavaScript. */
export function ThemeToggle() {
  const uv = useSyncExternalStore(subscribe, isUv, () => false);

  function toggle() {
    const next = uv ? "day" : "uv";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit.
    }
  }

  return (
    <button type="button" className="theme-toggle js-only" aria-pressed={uv} onClick={toggle}>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <circle cx="12" cy="12" r="5" fill="currentColor" />
        <path
          d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
      <span>UV</span>
      <span className="sr-only">dark theme</span>
    </button>
  );
}
