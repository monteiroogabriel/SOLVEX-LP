import { pageLocale, type LocalePageProps } from "@/lib/page-locale";
import { translator } from "@/content/translator";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
export const alt = "Solvex";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function OpenGraphImage({ params }: LocalePageProps) {
  const t = translator(await pageLocale(params));
  const font = await readFile(
    join(process.cwd(), "src/app/fonts/SpaceGrotesk-Medium.ttf"),
  );
  const logo = await readFile(
    join(process.cwd(), "public/brand/solvex-logo.png"),
  );
  return new ImageResponse(
    <div
      style={{
        background: "#0A0A0A",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "60px 75px",
        fontFamily: "Space Grotesk",
      }}
    >
      <img
        src={`data:image/png;base64,${logo.toString("base64")}`}
        width={200}
        height={60}
        alt="Solvex"
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 90,
          letterSpacing: "-4px",
          lineHeight: 1.04,
          marginTop: 44,
          color: "#FFFFFF",
        }}
      >
        <span>{t("Technology.")}</span>
        <span>{t("Creativity.")}</span>
        <span style={{ color: "#DAFF36" }}>{t("Evolution.")}</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "auto",
          fontSize: 15,
          color: "#A3A59B",
          borderTop: "1px solid #33372B",
          paddingTop: 20,
        }}
      >
        <span>{t("Independent Digital Solutions Company.")}</span>
        <span>{t("MADRID, ESPAÑA")}</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: font, weight: 500, style: "normal" },
      ],
    },
  );
}
