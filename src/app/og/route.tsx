import { ImageResponse } from "next/og";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(135deg, #020617 0%, #0f172a 45%, #1e1b4b 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "24px",
            fontWeight: 800,
            color: "#60a5fa",
          }}
        >
          <span>ATAUR AGENCY</span>
          <span style={{ color: "#475569" }}>•</span>
          <span style={{ color: "#cbd5e1", fontSize: "20px", fontWeight: 600 }}>
            Ranchi & Bokaro, Jharkhand, India
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Web Development, Digital Marketing & AI Automation
          </div>
          <div style={{ fontSize: "26px", color: "#94a3b8", lineHeight: 1.35 }}>
            Custom Next.js Websites • SEO & Performance Ads • n8n AI Workflows • 10 SaaS Utility Apps
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#cbd5e1",
          }}
        >
          <span>atauragency.in</span>
          <span style={{ color: "#34d399", fontWeight: 700 }}>
            Explore Services & /apps Marketplace
          </span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
