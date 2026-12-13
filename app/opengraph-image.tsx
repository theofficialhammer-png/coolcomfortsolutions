import { ImageResponse } from "next/og";

export const alt = "Cool Comfort Solutions — HVAC contractor in Baytown, TX";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "linear-gradient(135deg, #082f49 0%, #0c4a6e 55%, #0369a1 100%)",
          padding: 80,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "linear-gradient(135deg, #0ea5e9, #075985)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
            }}
          >
            ❄
          </div>
          <div style={{ display: "flex", fontSize: 56, fontWeight: 700 }}>
            Cool Comfort Solutions
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            lineHeight: 1.4,
            color: "#e0f2fe",
            maxWidth: 900,
          }}
        >
          Creating clean and comfortable environments, one customer at a time.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 44 }}>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 700,
              background: "#c2410c",
              padding: "14px 32px",
              borderRadius: 999,
            }}
          >
            (832) 779-2665
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#bae6fd" }}>
            Baytown, TX · TACLA53620E
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
