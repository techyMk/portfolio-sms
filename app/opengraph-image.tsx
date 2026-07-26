import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0e1114",
          color: "#e9ecef",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontSize: 26, letterSpacing: 5, color: "#e9ecef" }}>
            {site.name.toUpperCase()}
          </div>
          <div style={{ display: "flex" }}>
            <div style={{ width: 22, height: 8, background: "#4c5a96" }} />
            <div style={{ width: 22, height: 8, background: "#c65f63" }} />
            <div style={{ width: 22, height: 8, background: "#f5a147" }} />
          </div>
        </div>
        <div style={{ marginTop: 32, fontSize: 58, lineHeight: 1.12 }}>
          {"Thermal Sciences & Computational Fluid Dynamics"}
        </div>
        <div style={{ marginTop: 24, fontSize: 24, color: "#9aa4ae" }}>
          {"Computational Fluid Dynamics Engineer — IIT Gandhinagar"}
        </div>
      </div>
    ),
    size
  );
}
