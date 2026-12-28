import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarketplaceHome from "@/components/apps/MarketplaceHome";
import JsonLd from "@/components/seo/JsonLd";
import {
  getMarketplaceFeed,
  getRazorpayPublicStatus,
} from "@/lib/marketplaceService";
import connectToDatabase from "@/lib/mongodb";
import MarketplaceSettings from "@/models/MarketplaceSettings";
import {
  MARKETPLACE_FAQS,
  ORG_ID,
  SITE_URL,
  buildPageMetadata,
} from "@/lib/seo-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Apps Marketplace — 10 Installable PWA Utility Micro-Apps",
    description:
      "Explore 10 installable PWA utility apps by Ataur Agency: QR Studio, Smart Calculator, GST Invoice Maker, Expense Tracker, PDF Tools, Daily Reminder, Digital Card, GPS Camera, AI Health Tracker & Notes. Try free live demos.",
    canonicalPath: "/apps",
    keywords: [
      "Ataur Agency Apps Marketplace",
      "PWA Utility Apps India",
      "GST Invoice Maker App",
      "QR Code Generator UPI India",
      "Offline PDF Tools",
      "Digital Visiting Card Maker",
      "GPS Camera Web App",
    ],
    ogImage: `${SITE_URL}/apps/og`,
  }),
  manifest: "/apps/manifest.webmanifest",
};

export default async function AppsMarketplacePage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string }>;
}) {
  const sp = searchParams ? await searchParams : {};
  const initialSearch = typeof sp?.q === "string" ? sp.q : "";

  let apps = [] as Awaited<ReturnType<typeof getMarketplaceFeed>>["apps"];
  let dbConnected = true;
  let dbNotice: string | undefined;

  try {
    const feed = await getMarketplaceFeed(false);
    apps = feed.apps;
    dbConnected = feed.dbConnected;
    dbNotice = feed.dbNotice;
  } catch (err) {
    console.error("[AppsPage] Error loading marketplace feed:", err);
  }

  const rz = getRazorpayPublicStatus();
  let bannerNotice = "";
  if (dbConnected) {
    try {
      await connectToDatabase();
      const settings = await MarketplaceSettings.findOne({ key: "global" })
        .select("bannerNotice")
        .lean<{ bannerNotice?: string } | null>();
      bannerNotice = settings?.bannerNotice || "";
    } catch {
      // ignore non-critical banner settings lookup error
    }
  }

  const marketplaceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/apps#collection`,
        name: "Ataur Agency Apps Marketplace",
        description:
          "10 installable PWA utility micro-apps with interactive free demos and one-time lifetime software licenses.",
        url: `${SITE_URL}/apps`,
        publisher: { "@id": ORG_ID },
        mainEntity: { "@id": `${SITE_URL}/apps#itemlist` },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/apps#itemlist`,
        numberOfItems: apps.length,
        itemListElement: apps.map((app, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `${SITE_URL}/apps/${app.slug}`,
          name: app.name,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Apps",
            item: `${SITE_URL}/apps`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: MARKETPLACE_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#030303] text-gray-900 dark:text-white transition-colors duration-300">
      <JsonLd data={marketplaceSchema} />
      <Navbar />
      <main>
        <MarketplaceHome
          initialApps={apps}
          razorpayMode={rz.mode}
          bannerNotice={bannerNotice}
          initialSearch={initialSearch}
          dbConnected={dbConnected}
          dbNotice={dbNotice}
        />
      </main>
      <Footer />
    </div>
  );
}
