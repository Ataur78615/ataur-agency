import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo-config";

export default function robots(): MetadataRoute.Robots {
  const disallowed = ["/admin", "/dashboard", "/api", "/apps/my-apps"];
  const allowed = ["/", "/services", "/apps", "/llms.txt"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: allowed,
        disallow: disallowed,
      },
      { userAgent: "Googlebot", allow: allowed, disallow: disallowed },
      { userAgent: "Bingbot", allow: allowed, disallow: disallowed },
      { userAgent: "Slurp", allow: allowed, disallow: disallowed },
      { userAgent: "Applebot", allow: allowed, disallow: disallowed },
      { userAgent: "OAI-SearchBot", allow: allowed, disallow: disallowed },
      { userAgent: "GPTBot", allow: allowed, disallow: disallowed },
      { userAgent: "ChatGPT-User", allow: allowed, disallow: disallowed },
      { userAgent: "Google-Extended", allow: allowed, disallow: disallowed },
      { userAgent: "ClaudeBot", allow: allowed, disallow: disallowed },
      { userAgent: "PerplexityBot", allow: allowed, disallow: disallowed },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
