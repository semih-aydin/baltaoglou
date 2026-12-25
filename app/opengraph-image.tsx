import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Emre Baltaoğlu — MotoGP & WorldSBK Spikeri, Motorsporları Yorumcusu";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const ppBuffer = await readFile(join(process.cwd(), "public", "emre-pp.jpg"));
  const ppSrc = `data:image/jpeg;base64,${ppBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050505",
          color: "#FFFFFF",
          padding: "56px 72px",
          fontFamily: "system-ui, sans-serif",
          border: "1px solid #1F1F23",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ width: "36px", height: "2px", backgroundColor: "#3B82F6" }} />
            <span
              style={{
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#60A5FA",
              }}
            >
              TÜRKİYE&apos;NİN MOTORSPORLARI SESİ
            </span>
          </div>
          <span
            style={{
              fontSize: "16px",
              fontWeight: 600,
              color: "#A1A1AA",
              letterSpacing: "0.08em",
            }}
          >
            emrebaltaoglu.com
          </span>
        </div>

        {/* Center row: portrait + massive title */}
        <div style={{ display: "flex", alignItems: "center", gap: "44px" }}>
          <img
            src={ppSrc}
            alt="Emre Baltaoğlu"
            width={184}
            height={184}
            style={{
              borderRadius: "999px",
              border: "3px solid #2563EB",
              objectFit: "cover",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                fontSize: "80px",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 0.94,
                color: "#FFFFFF",
              }}
            >
              EMRE BALTAOĞLU
            </div>
            <div
              style={{
                fontSize: "26px",
                fontWeight: 500,
                color: "#D4D4D8",
                letterSpacing: "-0.01em",
              }}
            >
              MotoGP &amp; WorldSBK Spikeri · Socrates Dergi · High Limit · Diabolica
            </div>
          </div>
        </div>

        {/* Bottom brand pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: "26px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["Servus TV", "Red Bull TV", "Socrates Dergi", "Rafine TV", "Diabolica"].map(
              (item) => (
                <div
                  key={item}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "999px",
                    border: "1px solid #27272A",
                    backgroundColor: "#111113",
                    color: "#E4E4E7",
                    fontSize: "16px",
                    fontWeight: 600,
                  }}
                >
                  {item}
                </div>
              )
            )}
          </div>
          <span style={{ fontSize: "16px", fontWeight: 700, color: "#60A5FA" }}>
            @baltaoglou
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
