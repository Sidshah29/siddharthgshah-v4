import Link from "next/link";
import { identity } from "@/lib/identity";

// The date is fixed when the site is built, which is when the content last changed.
const updated = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
}).format(new Date());

export function SiteFooter() {
  return (
    <footer className="imprint">
      <p>
        Designed and built by Siddharth Shah. Set in Bodoni Moda, Archivo and Martian Mono.
      </p>
      <p className="imprint-meta">
        <span>Last updated {updated}</span>
        <Link href="/writing/states-that-pay">Research note</Link>
        <a href={identity.cv.href} target="_blank" rel="noopener">
          CV (PDF)
        </a>
        <span>© {new Date().getFullYear()} Siddharth Shah</span>
      </p>
    </footer>
  );
}
