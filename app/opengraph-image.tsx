import { ImageResponse } from "next/og"

export const alt = "Khizar Ali, AI engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#f4eadb",
          color: "#17323a",
        }}
      >
        <div style={{ fontSize: 36 }}>Khizar Ali, AI/ML Engineer</div>
        <div style={{ fontSize: 88, lineHeight: 1.12, letterSpacing: -5 }}>
          I build AI that can see, and agents that know when to ask.
        </div>
      </div>
    ),
    size,
  )
}
