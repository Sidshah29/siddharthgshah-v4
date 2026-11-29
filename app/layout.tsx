import type { Metadata, Viewport } from "next";
import { Archivo, Bodoni_Moda, Martian_Mono } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { home } from "@/lib/home";
import { identity } from "@/lib/identity";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const martian = Martian_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-martian",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(identity.siteUrl),
  title: { default: home.title, template: `%s · ${identity.name}` },
  description: home.description,
  authors: [{ name: identity.name, url: identity.siteUrl }],
  openGraph: { type: "website", siteName: identity.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E6E9DE" },
    { media: "(prefers-color-scheme: dark)", color: "#0F0A1E" },
  ],
};

// Runs before first paint: marks that scripts work and applies a saved theme,
// so the page never flashes the wrong palette.
const bootScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var t=localStorage.getItem("theme");if(t==="day"||t==="uv")d.dataset.theme=t}catch(e){}})()`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  url: identity.siteUrl,
  jobTitle: "Co-founder, Product and Engineering",
  worksFor: { "@type": "Organization", name: "Complalg" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Pennsylvania State University" },
  sameAs: [identity.linkedin.url, identity.github.url],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${archivo.variable} ${martian.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
