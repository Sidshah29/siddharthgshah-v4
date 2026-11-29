import type { Metadata } from "next";
import Link from "next/link";
import { CvStub } from "@/components/CvStub";
import { Rosette } from "@/components/Rosette";
import { home } from "@/lib/home";
import { identity } from "@/lib/identity";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const { complalg, background, writing, contact } = home;

  return (
    <div className="sheet">
      <section className="note" aria-labelledby="name">
        <Rosette seed={`${identity.name}|${home.lede}`} className="note-rosette" />
        <div className="note-body">
          <p className="lettering">{home.issuer}</p>
          <h1 id="name">{identity.name}</h1>
          <p className="lede">{home.lede}</p>
          <CvStub variant="ticket" />

          <article className="filing" aria-labelledby="complalg">
            <p className="lettering filing-label">{complalg.label}</p>
            <h2 id="complalg">{complalg.name}</h2>
            <p className="filing-headline">{complalg.headline}</p>
            <ul className="proofs">
              {complalg.proofs.map((proof) => (
                <li key={proof.figure}>
                  <span className="figure">{proof.figure}</span>
                  <span>{proof.text}</span>
                </li>
              ))}
            </ul>
            <p className="mono-note">{complalg.role}</p>
          </article>

          <section className="background" aria-labelledby="background">
            <h2 id="background" className="lettering">
              {background.heading}
            </h2>
            <p>
              <strong>{background.degree}</strong>
              <br />
              {background.institution}
            </p>
            <p>{background.before}</p>
          </section>
        </div>
        <CvStub variant="stub" />
      </section>

      <section className="block" aria-labelledby="writing">
        <h2 id="writing">{writing.heading}</h2>
        <ul className="writing-list">
          {writing.items.map((item) => (
            <li key={item.href} className="writing-card">
              <p className="lettering">{item.kind}</p>
              <h3>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener">
                    {item.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={item.href}>{item.title}</Link>
                )}
              </h3>
              <p>{item.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="block cover" aria-labelledby="contact">
        <h2 id="contact">{contact.heading}</h2>
        <dl className="addresses">
          <div>
            <dt className="lettering">Email</dt>
            <dd>
              <a href={`mailto:${identity.email}`}>{identity.email}</a>
            </dd>
          </div>
          <div>
            <dt className="lettering">LinkedIn</dt>
            <dd>
              <a href={identity.linkedin.url} target="_blank" rel="noopener">
                {identity.linkedin.handle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
          <div>
            <dt className="lettering">GitHub</dt>
            <dd>
              <a href={identity.github.url} target="_blank" rel="noopener">
                {identity.github.handle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
