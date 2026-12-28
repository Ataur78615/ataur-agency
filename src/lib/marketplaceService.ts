import crypto from "crypto";
import connectToDatabase, { classifyMongoError } from "@/lib/mongodb";
import MarketplaceApp from "@/models/MarketplaceApp";
import MarketplaceSettings from "@/models/MarketplaceSettings";
import AppPurchase from "@/models/AppPurchase";
import AppLicense from "@/models/AppLicense";
import AppReview from "@/models/AppReview";
import { INITIAL_APPS_CATALOG, AppCatalogItem } from "@/lib/appsCatalog";

let seededPromise: Promise<void> | null = null;

export async function ensureMarketplaceSeeded(): Promise<void> {
  if (!seededPromise) {
    seededPromise = (async () => {
      try {
        await connectToDatabase();
        const ops = INITIAL_APPS_CATALOG.map((app) => ({
          updateOne: {
            filter: { slug: app.slug },
            update: { $setOnInsert: app },
            upsert: true,
          },
        }));
        await MarketplaceApp.bulkWrite(ops);
        await MarketplaceSettings.updateOne(
          { key: "global" },
          { $setOnInsert: { key: "global" } },
          { upsert: true }
        );
      } catch (err) {
        seededPromise = null;
        throw err;
      }
    })();
  }
  return seededPromise;
}

export interface MarketplaceAppWithStats extends AppCatalogItem {
  averageRating: number;
  reviewCount: number;
  purchaseCount?: number;
}

export interface MarketplaceFeedResult {
  apps: MarketplaceAppWithStats[];
  dbConnected: boolean;
  dbNotice?: string;
}

export async function getPublicMarketplaceApps(
  includeDisabled = false
): Promise<MarketplaceAppWithStats[]> {
  const feed = await getMarketplaceFeed(includeDisabled);
  return feed.apps;
}

export async function getMarketplaceFeed(
  includeDisabled = false
): Promise<MarketplaceFeedResult> {
  try {
    await ensureMarketplaceSeeded();
    const query = includeDisabled ? {} : { isEnabled: true };
    const docs = await MarketplaceApp.find(query)
      .sort({ sortOrder: 1, name: 1 })
      .lean<Array<Partial<AppCatalogItem> & { slug: string; name: string }>>();

    const reviewStats = await AppReview.aggregate([
      { $match: { isApproved: true, isVerifiedPurchase: true } },
      {
        $group: {
          _id: "$appSlug",
          averageRating: { $avg: "$rating" },
          reviewCount: { $sum: 1 },
        },
      },
    ]);

    const statsMap = new Map<
      string,
      { averageRating: number; reviewCount: number }
    >();
    for (const s of reviewStats) {
      statsMap.set(s._id, {
        averageRating: Number((s.averageRating || 0).toFixed(1)),
        reviewCount: s.reviewCount || 0,
      });
    }

    const apps = docs.map((doc) => {
        const stat = statsMap.get(doc.slug) || {
          averageRating: 0,
          reviewCount: 0,
        };
        return {
          slug: doc.slug,
          name: doc.name,
          shortName: doc.shortName || doc.name,
          tagline: doc.tagline || "",
          description: doc.description || "",
          category: (doc.category || "Utilities") as AppCatalogItem["category"],
          price: doc.price ?? 99,
          originalPrice: doc.originalPrice ?? 99,
          iconName: doc.iconName || "qr",
          accentGradient: doc.accentGradient || "from-blue-600 to-indigo-600",
          accentColor: doc.accentColor || "#2563eb",
          badge: doc.badge || "",
          features: doc.features || [],
          demoHighlights: doc.demoHighlights || [],
          screenshots: doc.screenshots || [],
          requiresPermissions: doc.requiresPermissions || [],
          thirdPartyDisclosure: doc.thirdPartyDisclosure || "",
          faqs: doc.faqs || [],
          sortOrder: doc.sortOrder ?? 10,
          isEnabled: doc.isEnabled !== false,
          averageRating: stat.averageRating,
          reviewCount: stat.reviewCount,
        };
      });

    return { apps, dbConnected: true };
  } catch (error) {
    const diag = classifyMongoError(error);
    console.error("[Marketplace] Falling back to static catalog:", diag.message, error);
    return {
      apps: INITIAL_APPS_CATALOG.filter((a) => includeDisabled || a.isEnabled).map(
        (app) => ({
          ...app,
          averageRating: 0,
          reviewCount: 0,
        })
      ),
      dbConnected: false,
      dbNotice: diag.message,
    };
  }
}

export async function getMarketplaceAppBySlug(
  slug: string,
  includeDisabled = false
): Promise<MarketplaceAppWithStats | null> {
  try {
    await ensureMarketplaceSeeded();
    const query: Record<string, unknown> = { slug };
    if (!includeDisabled) query.isEnabled = true;
    const doc = await MarketplaceApp.findOne(query).lean<
      (Partial<AppCatalogItem> & { slug: string; name: string }) | null
    >();
    if (!doc) return null;

    const reviewStats = await AppReview.aggregate([
      { $match: { appSlug: slug, isApproved: true, isVerifiedPurchase: true } },
      {
        $group: {
          _id: "$appSlug",
          averageRating: { $avg: "$rating" },
          reviewCount: { $sum: 1 },
        },
      },
    ]);
    const stat = reviewStats[0] || { averageRating: 0, reviewCount: 0 };

    return {
      slug: doc.slug,
      name: doc.name,
      shortName: doc.shortName || doc.name,
      tagline: doc.tagline || "",
      description: doc.description || "",
      category: (doc.category || "Utilities") as AppCatalogItem["category"],
      price: doc.price ?? 99,
      originalPrice: doc.originalPrice ?? 99,
      iconName: doc.iconName || "qr",
      accentGradient: doc.accentGradient || "from-blue-600 to-indigo-600",
      accentColor: doc.accentColor || "#2563eb",
      badge: doc.badge || "",
      features: doc.features || [],
      demoHighlights: doc.demoHighlights || [],
      screenshots: doc.screenshots || [],
      requiresPermissions: doc.requiresPermissions || [],
      thirdPartyDisclosure: doc.thirdPartyDisclosure || "",
      faqs: doc.faqs || [],
      sortOrder: doc.sortOrder ?? 10,
      isEnabled: doc.isEnabled !== false,
      averageRating: Number((stat.averageRating || 0).toFixed(1)),
      reviewCount: stat.reviewCount || 0,
    };
  } catch (error) {
    console.error("Error fetching app by slug:", error);
    const fallback = INITIAL_APPS_CATALOG.find((a) => a.slug === slug);
    if (!fallback) return null;
    return { ...fallback, averageRating: 0, reviewCount: 0 };
  }
}

export function generateLicenseKey(appSlug: string): string {
  const prefix = appSlug
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 3)
    .toUpperCase()
    .padEnd(3, "X");
  const seg = () => crypto.randomBytes(2).toString("hex").toUpperCase();
  return `ATAUR-${prefix}-${seg()}-${seg()}-${seg()}`;
}

/**
 * Idempotently marks purchase as paid and ensures exactly ONE license exists for the purchase.
 */
export async function activateLicenseForPurchase(params: {
  purchaseId: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  webhookVerified?: boolean;
}) {
  await connectToDatabase();

  const purchase = await AppPurchase.findById(params.purchaseId);
  if (!purchase) {
    throw new Error("Purchase record not found");
  }

  // Prevent duplicate license creation if another webhook/verify call already activated it
  const existingLicense = await AppLicense.findOne({ purchaseId: purchase._id });
  if (existingLicense) {
    if (params.webhookVerified && !purchase.webhookVerified) {
      purchase.webhookVerified = true;
      await purchase.save();
    }
    return { purchase, license: existingLicense, alreadyActivated: true };
  }

  // Check if another active license already exists for this user + app
  const activeForApp = await AppLicense.findOne({
    userId: purchase.userId,
    appSlug: purchase.appSlug,
    status: "active",
  });

  if (activeForApp) {
    purchase.status = "paid";
    purchase.verifiedAt = purchase.verifiedAt || new Date();
    if (params.razorpayPaymentId && !purchase.razorpayPaymentId) {
      purchase.razorpayPaymentId = params.razorpayPaymentId;
    }
    if (params.webhookVerified) purchase.webhookVerified = true;
    await purchase.save();
    return { purchase, license: activeForApp, alreadyActivated: true };
  }

  purchase.status = "paid";
  purchase.verifiedAt = purchase.verifiedAt || new Date();
  if (params.razorpayPaymentId) {
    purchase.razorpayPaymentId = params.razorpayPaymentId;
  }
  if (params.razorpaySignature) {
    purchase.razorpaySignature = params.razorpaySignature;
  }
  if (params.webhookVerified) {
    purchase.webhookVerified = true;
  }
  await purchase.save();

  // Retry loop on rare licenseKey collision
  let license = null;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      license = await AppLicense.create({
        licenseKey: generateLicenseKey(purchase.appSlug),
        userId: purchase.userId,
        appSlug: purchase.appSlug,
        purchaseId: purchase._id,
        status: "active",
        activatedAt: new Date(),
      });
      break;
    } catch (err: unknown) {
      const mongoErr = err as { code?: number; keyPattern?: Record<string, unknown> };
      // Unique purchaseId collision means concurrent request won the race
      if (mongoErr?.code === 11000 && mongoErr?.keyPattern?.purchaseId) {
        license = await AppLicense.findOne({ purchaseId: purchase._id });
        break;
      }
      if (mongoErr?.code === 11000 && mongoErr?.keyPattern?.licenseKey) {
        continue;
      }
      throw err;
    }
  }

  if (!license) {
    throw new Error("Could not create license record");
  }

  return { purchase, license, alreadyActivated: false };
}

export function getRazorpayPublicStatus() {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";
  const hasSecret = Boolean(process.env.RAZORPAY_KEY_SECRET);
  const webhookConfigured = Boolean(process.env.RAZORPAY_WEBHOOK_SECRET);

  let mode: "test" | "live" | "unconfigured" = "unconfigured";
  if (keyId && hasSecret) {
    mode = keyId.startsWith("rzp_live_") ? "live" : "test";
  }

  return {
    configured: Boolean(keyId && hasSecret),
    mode,
    webhookConfigured,
    keyId: keyId || "",
  };
}
