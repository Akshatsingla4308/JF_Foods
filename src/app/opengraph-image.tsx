import { ImageResponse } from "next/og";
export const alt = "Jadli Foods — Goodness, from the source.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#163e2c",
        color: "#f6f5ee",
        padding: "70px",
      }}
    >
      <div style={{ fontSize: 28, letterSpacing: 5 }}>JADLI FOODS</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 78,
          lineHeight: 1.1,
        }}
      >
        Goodness,<span style={{ color: "#efb64d" }}>from the source.</span>
      </div>
      <div style={{ fontSize: 22 }}>
        Fruit ingredients. Mansa foods. Since 1999.
      </div>
    </div>,
    size,
  );
}
