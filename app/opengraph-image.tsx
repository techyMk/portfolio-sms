import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const alt = site.name;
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
          background: "#0a0a0a",
          color: "#f5f5f5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontSize: 26, letterSpacing: 5, color: "#f5f5f5" }}>
            {site.name.toUpperCase()}
          </div>
          <div style={{ display: "flex" }}>
            <div style={{ width: 22, height: 8, background: "#3d3d3d" }} />
            <div style={{ width: 22, height: 8, background: "#a1a1a1" }} />
            <div style={{ width: 22, height: 8, background: "#f5f5f5" }} />
          </div>
        </div>
        <div style={{ marginTop: 32, fontSize: 58, lineHeight: 1.12 }}>
          {"Thermal Sciences & Computational Fluid Dynamics"}
        </div>
        <div style={{ marginTop: 24, fontSize: 24, color: "#a1a1a1" }}>
          {"Mechanical Engineer, IIT Gandhinagar"}
        </div>
      </div>
    ),
    size
  );
}
