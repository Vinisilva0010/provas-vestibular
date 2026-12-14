import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteName } from "./site";

// Lexend (SIL Open Font License, src/assets/fonts/OFL.txt), bundled so the
// image never depends on a font download at build time.
async function loadFonts() {
  const dir = join(process.cwd(), "src/assets/fonts");
  const [bold, black] = await Promise.all([
    readFile(join(dir, "lexend-latin-700-normal.woff")),
    readFile(join(dir, "lexend-latin-900-normal.woff")),
  ]);
  return [
    { name: "Lexend", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Lexend", data: black, weight: 900 as const, style: "normal" as const },
  ];
}

/** Cuts at a word so the card never shows half a word. */
export function ogLine(text: string, max = 100): string {
  const first = (text.split(",")[0] ?? text).trim();
  if (first.length <= max) return first;
  const cut = first.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export const ogSize = { width: 1200, height: 630 };

/** Share image: light background, black bold text, thick border, like the site. */
export async function ogCard({
  kicker,
  title,
  lines,
  titleSize = 92,
}: {
  kicker: string;
  title: string;
  lines: string[];
  titleSize?: number;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 40,
          background: "#fdf6e3",
          fontFamily: "Lexend",
          fontWeight: 700,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "8px solid #111111",
            borderRadius: 32,
            background: "#ffffff",
            padding: "48px 56px",
            color: "#111111",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                border: "4px solid #111111",
                borderRadius: 999,
                background: "#ffd23f",
                padding: "8px 24px",
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              {kicker}
            </div>
            <div style={{ display: "flex", marginTop: 28, fontSize: titleSize, fontWeight: 900, lineHeight: 1.05 }}>{title}</div>
            {lines.map((line) => (
              <div key={line} style={{ display: "flex", marginTop: 16, fontSize: 34, fontWeight: 700 }}>
                {line}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 900 }}>{siteName}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await loadFonts() },
  );
}
