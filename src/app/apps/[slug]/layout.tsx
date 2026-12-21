import type { Metadata } from "next";
import { getCatalogAppBySlug } from "@/lib/appsCatalog";
import { getMarketplaceAppBySlug } from "@/lib/marketplaceService";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const liveApp = await getMarketplaceAppBySlug(slug, false).catch(() => null);
  const app = liveApp || getCatalogAppBySlug(slug);

  if (!app) {
    return buildPageMetadata({
      title: "App Not Found",
      description: "Browse installable PWA utility apps on Ataur Agency.",
      canonicalPath: `/apps/${slug}`,
      noIndex: true,
    });
  }

  const healthExtra =
    slug === "ai-health-tracker"
      ? " General wellness tool only; not a medical diagnosis or substitute for professional medical care."
      : "";

  const meta = buildPageMetadata({
    title: `${app.name} (₹${app.price}) — Live Demo & PWA App`,
    description: `${app.tagline} One-time lifetime software license at ₹${app.price}.${healthExtra}`,
    canonicalPath: `/apps/${slug}`,
    keywords: [
      app.name,
      `${app.shortName} PWA`,
      app.category,
      "Ataur Agency Apps",
      ...app.features.slice(0, 3),
    ],
    ogImage: `${SITE_URL}/apps/${slug}/og`,
  });

  return {
    ...meta,
    manifest: `/apps/${slug}/manifest.webmanifest`,
  };
}

export default function AppSlugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
