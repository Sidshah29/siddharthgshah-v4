import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Rosette } from "@/components/Rosette";
import { researchNote as note } from "@/lib/research-note";

export const metadata: Metadata = {
  title: note.title,
  description: note.description,
  alternates: { canonical: "/writing/states-that-pay" },
  openGraph: { type: "article", title: note.title, description: note.description },
};

export default function ResearchNotePage() {
  return (
    <article className="sheet note-page">
      <header className="note-masthead">
        <Rosette seed={note.title} className="masthead-rosette" />
        <p className="lettering">Research note</p>
        <h1>{note.title}</h1>
        <p className="subtitle">{note.subtitle}</p>
        <p className="mono-note">{note.byline}</p>
        <p className="edition">{note.edition}</p>
      </header>

      <aside className="key-figures" aria-labelledby="key-figures">
        <h2 id="key-figures" className="lettering">
          Key figures
        </h2>
        <dl>
          {note.keyFigures.map((item) => (
            <div key={item.figure}>
              <dt className="figure">{item.figure}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </aside>

      <div className="note-text">
        <p className="lede">{note.lede}</p>
        {note.sections.map((section, i) => (
          <section key={section.heading ?? i}>
            {section.heading && <h2>{section.heading}</h2>}
            {section.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {"chart" in section && section.chart && (
              <figure className="exhibit">
                <Image
                  src={section.chart.src}
                  alt={section.chart.alt}
                  width={section.chart.width}
                  height={section.chart.height}
                  sizes="(min-width: 768px) 720px, 100vw"
                />
                <figcaption>
                  <span>{section.chart.caption}</span>
                  <span className="source">Source: {section.chart.source}</span>
                </figcaption>
              </figure>
            )}
            {"after" in section && section.after?.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </section>
        ))}

        <section className="method" aria-labelledby="method">
          <h2 id="method">Method and sources</h2>
          <ul>
            {note.method.map((line) => (
              <li key={line.slice(0, 40)}>{line}</li>
            ))}
          </ul>
          <ul>
            {note.sourceLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener">
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <p className="back">
          <Link href="/">Back to the front page</Link>
        </p>
      </div>
    </article>
  );
}
