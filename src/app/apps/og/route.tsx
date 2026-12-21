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
            "linear-gradient(135deg, #020617 0%, #172554 55%, #312e81 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: "24px", fontWeight: 800, color: "#60a5fa" }}>
            ATAUR AGENCY APPS MARKETPLACE
          </span>
          <span
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              background: "rgba(59,130,246,0.2)",
              border: "1px solid rgba(96,165,250,0.4)",
              fontSize: "18px",
              fontWeight: 700,
              color: "#93c5fd",
            }}
          >
            Starting ₹99 • Lifetime License
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "56px", fontWeight: 900, lineHeight: 1.1 }}>
            10 Installable PWA Utility Micro-Apps
          </div>
          <div style={{ fontSize: "25px", color: "#cbd5e1", lineHeight: 1.4 }}>
            QR Studio • Smart Calculator • Invoice Maker • Expense Tracker • PDF Tools • Daily Reminder • Digital Card • GPS Camera • AI Health Tracker • Notes
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: "22px",
            fontSize: "20px",
            color: "#cbd5e1",
          }}
        >
          <span>Try Free Live Demos → Purchase → Install PWA</span>
          <span style={{ color: "#34d399", fontWeight: 700 }}>atauragency.in/apps</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
