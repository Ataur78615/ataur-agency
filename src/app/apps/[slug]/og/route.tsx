import { ImageResponse } from "next/og";
import { getCatalogAppBySlug } from "@/lib/appsCatalog";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const app = getCatalogAppBySlug(slug);
  const title = app?.name || "Ataur Agency App";
  const tagline =
    app?.tagline || "Installable PWA utility app by Ataur Agency.";
  const category = app?.category || "SaaS Micro-App";
  const price = app?.price ? `₹${app.price}` : "₹99+";
  const accent = app?.accentColor || "#2563eb";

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
          background: `linear-gradient(135deg, #020617 0%, #0f172a 60%, ${accent} 140%)`,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "22px", fontWeight: 800, color: "#93c5fd" }}>
            ATAUR AGENCY • {category.toUpperCase()}
          </span>
          <span
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              background: accent,
              fontSize: "24px",
              fontWeight: 900,
            }}
          >
            {price} One-Time
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "62px", fontWeight: 900, lineHeight: 1.08 }}>
            {title}
          </div>
          <div style={{ fontSize: "28px", color: "#cbd5e1", lineHeight: 1.35 }}>
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "22px",
            fontSize: "20px",
            color: "#cbd5e1",
          }}
        >
          <span>Free Interactive Demo • Installable PWA</span>
          <span style={{ fontWeight: 700, color: "#34d399" }}>
            atauragency.in/apps/{slug}
          </span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
