import Link from "next/link";
import { identity } from "@/lib/identity";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        {identity.name}
      </Link>
      <div className="header-actions">
        <ThemeToggle />
        <a href={identity.cv.href} target="_blank" rel="noopener" className="ticket-button">
          CV <span className="sr-only">(PDF, opens in a new tab)</span>
        </a>
      </div>
    </header>
  );
}
