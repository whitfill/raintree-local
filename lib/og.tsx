import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export function ogImage(opts: { kicker: string; title: string; footer?: string }) {
  const size = opts.title.length > 70 ? 54 : opts.title.length > 45 ? 64 : 74;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#2F3B22", padding: "64px 72px", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#D9BE7A" }}>{opts.kicker}</div>
        <div style={{ display: "flex", fontSize: size, fontWeight: 700, lineHeight: 1.12, maxWidth: 1040 }}>{opts.title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30, color: "#E8E2D0", borderTop: "2px solid #C9A24B", paddingTop: 24 }}>
          <span style={{ display: "flex", fontWeight: 700 }}>Raintree Marketing Services</span>
          <span style={{ display: "flex" }}>{opts.footer ?? "raintreems.com"}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
