import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppDetailView from "@/components/apps/AppDetailView";
import JsonLd from "@/components/seo/JsonLd";
import {
  getMarketplaceAppBySlug,
  getRazorpayPublicStatus,
} from "@/lib/marketplaceService";
import { getCurrentSession } from "@/lib/customerAuth";
import connectToDatabase from "@/lib/mongodb";
import AppLicense from "@/models/AppLicense";
import AppReview from "@/models/AppReview";
import { ORG_ID, SITE_URL } from "@/lib/seo-config";

export const dynamic = "force-dynamic";

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = await getMarketplaceAppBySlug(slug, false);
  if (!app) {
    notFound();
  }

  let reviews: any[] = [];
  let isLicensed = false;
  let licenseKey: string | null = null;

  try {
    await connectToDatabase();
    const rawReviews = await AppReview.find({
      appSlug: slug,
      isApproved: true,
      isVerifiedPurchase: true,
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .select("userName rating title comment isVerifiedPurchase createdAt")
      .lean();

    reviews = rawReviews.map((r: any) => ({
      _id: r._id.toString(),
      userName: r.userName,
      rating: r.rating,
      title: r.title,
      comment: r.comment,
      isVerifiedPurchase: r.isVerifiedPurchase,
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : "",
    }));

    const session = await getCurrentSession();
    if (session) {
      const lic: any = await AppLicense.findOne({
        userId: session.userId,
        appSlug: slug,
        status: "active",
      })
        .select("licenseKey")
        .lean();
      if (lic) {
        isLicensed = true;
        licenseKey = lic.licenseKey;
      }
    }
  } catch (err) {
    console.error("AppDetailPage DB error:", err);
  }

  const rz = getRazorpayPublicStatus();

  const softwareCategoryMap: Record<string, string> = {
    Utilities: "UtilitiesApplication",
    "Finance & Billing": "FinanceApplication",
    Productivity: "ProductivityApplication",
    "Marketing & Identity": "BusinessApplication",
    "Health & Field":
      slug === "ai-health-tracker"
        ? "HealthApplication"
        : "UtilitiesApplication",
  };

  const appJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/apps/${app.slug}#app`,
        name: app.name,
        description:
          app.slug === "ai-health-tracker"
            ? `${app.description} Disclaimer: General wellness tracking only; not a medical diagnosis or substitute for a healthcare professional.`
            : app.description,
        applicationCategory:
          softwareCategoryMap[app.category] || "WebApplication",
        operatingSystem: "Web, Android, iOS (PWA)",
        url: `${SITE_URL}/apps/${app.slug}`,
        image: `${SITE_URL}/apps/${app.slug}/og`,
        featureList: app.features,
        provider: { "@id": ORG_ID },
        offers: {
          "@type": "Offer",
          price: String(app.price),
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/apps/${app.slug}`,
        },
        ...(app.reviewCount > 0
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: String(app.averageRating),
                reviewCount: String(app.reviewCount),
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Apps Marketplace",
            item: `${SITE_URL}/apps`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: app.name,
            item: `${SITE_URL}/apps/${app.slug}`,
          },
        ],
      },
      ...(app.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: app.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#030303] text-gray-900 dark:text-white transition-colors duration-300">
      <JsonLd data={appJsonLd} />
      <Navbar />
      <main>
        <AppDetailView
          initialApp={app}
          initialReviews={reviews}
          initialIsLicensed={isLicensed}
          initialLicenseKey={licenseKey}
          razorpayMode={rz.mode}
        />
      </main>
      <Footer />
    </div>
  );
}
