import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const alt = "Hussaini Automations — custom business systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const logo = `data:image/png;base64,${fs.readFileSync(path.join(process.cwd(), "public", "assets", "logo.png")).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e4f4a", color: "#fff", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30, fontWeight: 600 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={64} height={69} alt="" />
          Hussaini Automations
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>
          <span>Your business.</span>
          <span>Your imagination.</span>
          <span style={{ color: "#ff7a62" }}>One unified system.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a9d0cb" }}>Custom business systems &amp; software engineering</div>
      </div>
    ),
    size,
  );
}