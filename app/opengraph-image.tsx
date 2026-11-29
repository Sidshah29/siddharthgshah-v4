import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { home } from "@/lib/home";
import { identity } from "@/lib/identity";
import { wavePath } from "@/lib/print/guilloche";

export const alt = `${identity.name}: ${home.lede}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (pkg: string, file: string) =>
  readFile(join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

export default async function OpenGraphImage() {
  const [bodoni, archivo] = await Promise.all([
    font("bodoni-moda", "bodoni-moda-latin-500-normal.woff"),
    font("archivo", "archivo-latin-500-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#E6E9DE",
          color: "#12302A",
          fontFamily: "Archivo",
          border: "18px solid #12302A",
          position: "relative",
        }}
      >
        <svg
          width="560"
          height="560"
          viewBox="0 0 400 400"
          style={{ position: "absolute", right: -110, top: -40, opacity: 0.35 }}
        >
          {[0, 1, 2, 3, 4].map((k) => (
            <path
              key={k}
              d={wavePath(200, 170, 22, 18)}
              fill="none"
              stroke="#3B2D8F"
              strokeWidth="0.8"
              transform={`rotate(${k * 4} 200 200)`}
            />
          ))}
        </svg>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, textTransform: "uppercase" }}>
          {home.issuer}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Bodoni", fontSize: 112, lineHeight: 1 }}>
            {identity.name}
          </div>
          <div style={{ display: "flex", fontFamily: "Bodoni", fontSize: 46, marginTop: 28 }}>
            {home.lede}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#3E554F" }}>
          {home.complalg.role}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bodoni", data: bodoni, weight: 500, style: "normal" },
        { name: "Archivo", data: archivo, weight: 500, style: "normal" },
      ],
    },
  );
}
