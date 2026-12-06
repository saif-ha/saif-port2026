import { ImageResponse } from "next/og";
export const alt =
  "Saif Eddine Harbaoui — Full Stack Developer & Cybersecurity Engineering Student";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#0b1015",
        color: "#eef3f6",
        borderTop: "8px solid #69d9ed",
      }}
    >
      <div style={{ display: "flex", fontSize: 24, color: "#69d9ed" }}>
        SOC · Blue Team · DevSecOps
      </div>
      <div style={{ display: "flex", fontSize: 80, letterSpacing: -4 }}>
        Saif Eddine Harbaoui
      </div>
      <div style={{ display: "flex", fontSize: 32, maxWidth: 1000 }}>
        Full Stack Developer & Cybersecurity Engineering Student
      </div>
      <div style={{ display: "flex", fontSize: 23, color: "#a3b2bd" }}>
        TEK-UP University · Tunisia · PFE internship 2027
      </div>
    </div>,
    size,
  );
}
