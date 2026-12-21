import { NextResponse } from "next/server";

export async function GET() {
  const manifest = {
    id: "/apps",
    name: "Ataur Agency Apps Marketplace",
    short_name: "Ataur Apps",
    description:
      "Utility PWA apps by Ataur Agency — QR Studio, Smart Calculator, Invoice Maker, Expense Tracker, PDF Tools & more.",
    start_url: "/apps",
    scope: "/apps",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/pwa-icons/marketplace-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/pwa-icons/marketplace-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };

  return NextResponse.json(manifest, {
    headers: {
      "Content-Type": "application/manifest+json",
    },
  });
}
