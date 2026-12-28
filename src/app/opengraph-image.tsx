import { ImageResponse } from "next/og";
export const alt = "VigorTech — Mobile, web and AI engineering from Africa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Cover() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: 80,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at 89% 20%, #27583d, #111915 66%)",
          color: "white",
          fontSize: 46,
        }}
      >
        <span style={{ color: "#92e6af" }}>VigorTech</span>
        <div
          style={{
            display: "flex",
            fontSize: 106,
            letterSpacing: -5,
            marginTop: 68,
          }}
        >
          Building software
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 106,
            letterSpacing: -5,
            color: "#92e6af",
          }}
        >
          from Africa.
        </div>
        <span style={{ fontSize: 32, marginTop: 54 }}>
          Mobile engineering · Web platforms · AI systems
        </span>
      </div>
    ),
    size,
  );
}
