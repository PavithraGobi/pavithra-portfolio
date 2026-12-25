import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Pavithra G, Full Stack Developer";
export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#06100F", color: "#edf0f7" }}>
      <div style={{ fontSize: 96 }}>Pavithra G</div>
      <div style={{ fontSize: 40, color: "#3EE8C4" }}>Full Stack Developer (AI/ML Integration)</div>
    </div>, size);
}
