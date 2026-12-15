import { ImageResponse } from "next/og";

export const alt = "noteware.dev. AI-native dev studio for businesses and associations.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Static sRGB equivalents of the light palette in globals.css. ImageResponse cannot read oklch tokens. */
const color = { background: "#ffffff", foreground: "#141414", muted: "#5b6166", border: "#e4e7eb", primary: "#1a76c4" };

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: color.background, color: color.foreground }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 34 }}>
          <div style={{ width: 44, height: 44, borderRadius: 9, background: color.primary, marginRight: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 20, height: 20, borderRadius: 5, background: color.background }} />
          </div>
          noteware
          <span style={{ color: color.muted }}>.dev</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, letterSpacing: -4, lineHeight: 1.02 }}>
          <div style={{ display: "flex" }}>AI-Native</div>
          <div style={{ display: "flex", color: color.primary }}>Product Craft.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: `2px solid ${color.border}`, paddingTop: 28, fontSize: 26, color: color.muted }}>
          <div style={{ display: "flex" }}>Websites. Custom software. AI workflows.</div>
          <div style={{ display: "flex" }}>Noteware Digital Solutions</div>
        </div>
      </div>
    ),
    size,
  );
}
