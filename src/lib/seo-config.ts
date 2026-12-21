import type { Metadata } from "next";

export const SITE_URL = "https://atauragency.in";
export const BRAND_NAME = "Ataur Agency";
export const BRAND_TAGLINE =
  "Website & App Development, Digital Marketing, AI Automation & SaaS Micro-Apps";
export const FOUNDER_NAME = "MD Ataur Ansari";
export const CONTACT_EMAIL = "atauragency@gmail.com";
export const CONTACT_PHONE = "+91-7250570798";
export const WHATSAPP_URL = "https://wa.me/917250570798";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const PRIMARY_LOCATIONS = [
  "Ranchi, Jharkhand, India",
  "Bokaro, Jharkhand, India",
  "Jamshedpur, Jharkhand, India",
  "Delhi NCR & Noida, India",
  "Pan-India & Global",
];

export const SOCIAL_PROFILES = [
  "https://www.linkedin.com/in/md-ataur-ansari-b18790271/",
  "https://www.instagram.com/ataurway/",
  "https://github.com/Ataur78615",
  "https://www.youtube.com/@Ataurtechbca",
  "https://www.facebook.com/profile.php?id=100075557272259",
];

export const CORE_SERVICES_LIST = [
  {
    name: "Website Development & Next.js Web Apps",
    path: "/services/nextjs-web-development",
    summary:
      "Custom Next.js, React, and MERN websites engineered for Core Web Vitals, technical SEO, and conversions.",
  },
  {
    name: "Web Application & Enterprise SaaS Systems",
    path: "/services/enterprise-systems",
    summary:
      "Multi-tenant CRM portals, RBAC dashboards, and scalable custom SaaS platforms.",
  },
  {
    name: "Digital Marketing & Performance Advertising",
    path: "/services/performance-marketing",
    summary:
      "ROI-focused Google Ads, Meta Ads, conversion tracking (GA4/CAPI), and lead generation.",
  },
  {
    name: "SEO, Local SEO & Google Business Profile",
    path: "/services/google-business-profile",
    summary:
      "Technical SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and Google Maps ranking.",
  },
  {
    name: "AI & n8n Workflow Automation",
    path: "/services/ai-n8n-lead-automation",
    summary:
      "24/7 AI agents, WhatsApp lead follow-up automation, and CRM syncing via n8n.",
  },
  {
    name: "Cyber Security Audits & VAPT",
    path: "/services/cyber-security",
    summary:
      "Authorized web security audits, vulnerability assessment, and penetration testing.",
  },
  {
    name: "SaaS Products & Micro-Apps Marketplace",
    path: "/apps",
    summary:
      "10 installable PWA utility micro-apps starting at ₹99 one-time license with free live demos.",
  },
];

export const MARKETPLACE_FAQS = [
  {
    q: "Are these one-time lifetime software license prices?",
    a: "Yes. Prices listed on Ataur Apps Marketplace are suggested one-time lifetime software license fees for each web & PWA app. Any separate hosting, domain, cloud storage, WhatsApp Business API, or external AI token usage charges are billed separately by third-party providers if you opt into external integrations.",
  },
  {
    q: "Can I try an app before buying?",
    a: "Yes. Every app on Ataur Agency Apps Marketplace includes an interactive Live Demo mode with sample data so you can test the UI and core workflow before purchasing without a credit card.",
  },
  {
    q: "How do I receive my license after Razorpay payment?",
    a: "Immediately after Razorpay payment succeeds, our server verifies the payment signature via HMAC-SHA256, generates a unique license key, unlocks that specific app in your account, and displays it in My Apps.",
  },
  {
    q: "Can I install these apps on Android, iPhone, or Desktop?",
    a: "Yes. Each app has its own Progressive Web App (PWA) manifest and route (/apps/<app-slug>), allowing you to install it cleanly onto your Android, iOS, or desktop home screen.",
  },
];

/**
 * Serialize JSON-LD safely by escaping `<` to prevent script-tag breakout / XSS.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Helper to generate consistent Next.js 16 route metadata with canonical & social tags.
 */
export function buildPageMetadata(options: {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  const ogImg = options.ogImage || `${SITE_URL}/og`;
  return {
    title: options.title,
    description: options.description,
    keywords: options.keywords,
    alternates: {
      canonical: options.canonicalPath,
    },
    robots: options.noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title: options.title,
      description: options.description,
      url: options.canonicalPath,
      siteName: BRAND_NAME,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: `${options.title} — ${BRAND_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      images: [ogImg],
      creator: "@ataurway",
    },
  };
}
