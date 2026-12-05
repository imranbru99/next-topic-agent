import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#f4f7fb",
          display: "flex",
          flexDirection: "column",
          padding: 3,
          gap: 2,
        }}
      >
        <div style={{ display: "flex", gap: 2 }}>
          <div style={{ width: 8, height: 8, border: "1px solid #1a2744" }} />
          <div style={{ width: 8, height: 8, border: "1px solid #1a2744" }} />
          <div style={{ width: 8, height: 8, border: "1px solid #1a2744" }} />
        </div>
        <div style={{ width: 26, height: 8, background: "#ffe14a", border: "1px solid #e2b400" }} />
        <div style={{ display: "flex", gap: 2 }}>
          <div style={{ width: 8, height: 8, border: "1px solid #1a2744" }} />
          <div style={{ width: 8, height: 8, border: "1px solid #1a2744" }} />
          <div style={{ width: 8, height: 8, border: "1px solid #1a2744" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
