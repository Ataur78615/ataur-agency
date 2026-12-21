import { NextResponse } from "next/server";
import { getCatalogAppBySlug } from "@/lib/appsCatalog";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const app = getCatalogAppBySlug(slug);

  const manifest = {
    id: `/apps/${slug}`,
    name: app ? app.name : "Ataur Agency App",
    short_name: app ? app.shortName : "Ataur App",
    description: app ? app.tagline : "Installable PWA by Ataur Agency",
    start_url: `/apps/${slug}`,
    scope: `/apps/${slug}`,
    display: "standalone",
    background_color: "#030712",
    theme_color: app ? app.accentColor : "#2563eb",
    icons: [
      {
        src: `/pwa-icons/${app ? app.slug : "marketplace"}-192.png`,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: `/pwa-icons/${app ? app.slug : "marketplace"}-512.png`,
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
