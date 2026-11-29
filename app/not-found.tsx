import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Misprint" };

export default function NotFound() {
  return (
    <div className="sheet misprint">
      <p className="lettering" aria-hidden="true">
        404
      </p>
      <h1>Misprint</h1>
      <p>This page did not make it through the press.</p>
      <ul>
        <li>
          <Link href="/">Front page</Link>
        </li>
        <li>
          <Link href="/writing/states-that-pay">Research note: The States That Pay</Link>
        </li>
      </ul>
    </div>
  );
}
