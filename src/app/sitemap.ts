import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo-config";
import { INITIAL_APPS_CATALOG } from "@/lib/appsCatalog";
import { PORTFOLIO_PROJECTS, BLOG_ARTICLES } from "@/lib/agencyData";
import connectToDatabase from "@/lib/mongodb";
import MarketplaceApp from "@/models/MarketplaceApp";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes = [
    { url: "", priority: 1.0, changeFrequency: "weekly" as const },
    { url: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/services", priority: 0.95, changeFrequency: "weekly" as const },
    { url: "/industries", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/projects", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/case-studies", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/pricing", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/apps", priority: 0.95, changeFrequency: "weekly" as const },
    { url: "/blog", priority: 0.85, changeFrequency: "weekly" as const },
    { url: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/india", priority: 0.85, changeFrequency: "monthly" as const },
    { url: "/usa", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/uk", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/uae", priority: 0.85, changeFrequency: "monthly" as const },
    { url: "/australia", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/careers", priority: 0.6, changeFrequency: "monthly" as const },
    { url: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" as const },
    { url: "/terms-and-conditions", priority: 0.4, changeFrequency: "yearly" as const },
    { url: "/Revenue-Leakage-Audit", priority: 0.75, changeFrequency: "monthly" as const },
  ];

  const serviceRoutes = [
    "/services/web-development",
    "/services/digital-marketing",
    "/services/seo",
    "/services/ai-automation",
    "/services/whatsapp-automation",
    "/services/business-process-automation",
    "/services/ecommerce-development",
    "/services/custom-software-development",
    "/services/cybersecurity",
    "/services/penetration-testing",
    "/services/website-security-hardening",
    "/services/ai-n8n-lead-automation",
    "/services/cyber-security",
    "/services/digital-growth-solutions",
    "/services/enterprise-systems",
    "/services/google-business-profile",
    "/services/nextjs-web-development",
    "/services/performance-advertising",
    "/services/performance-marketing",
    "/services/social-media-handling",
    "/services/ugc-cgi-ads",
    "/services/web-design-development",
  ];

  const industryRoutes = [
    "/industries/real-estate",
    "/industries/hospitality",
    "/industries/healthcare",
    "/industries/education",
    "/industries/ecommerce",
    "/industries/startups",
  ];

  const citySlugs = ["ranchi", "bokaro", "jamshedpur", "patna", "siwan", "noida"];

  let appEntries: { slug: string; updatedAt: Date }[] = INITIAL_APPS_CATALOG.map(
    (app) => ({
      slug: app.slug,
      updatedAt: now,
    })
  );

  try {
    await connectToDatabase();
    const dbApps = await MarketplaceApp.find({ isEnabled: true })
      .select("slug updatedAt")
      .lean<Array<{ slug: string; updatedAt?: Date }>>();
    if (dbApps.length > 0) {
      appEntries = dbApps.map((a) => ({
        slug: a.slug,
        updatedAt: a.updatedAt ? new Date(a.updatedAt) : now,
      }));
    }
  } catch {
    // Fallback cleanly to INITIAL_APPS_CATALOG if DB is offline during static generation
  }

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route.url}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...serviceRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...industryRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...appEntries.map((app) => ({
      url: `${SITE_URL}/apps/${app.slug}`,
      lastModified: app.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...PORTFOLIO_PROJECTS.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...BLOG_ARTICLES.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...citySlugs.map((city) => ({
      url: `${SITE_URL}/location/${city}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];
}
