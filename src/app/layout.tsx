import type { Metadata } from "next";
import {
  Inter,
  Poppins,
  Space_Grotesk,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import {
  BRAND_NAME,
  FOUNDER_NAME,
  SITE_URL,
} from "@/lib/seo-config";

const interAccess = Inter({ subsets: ["latin"], variable: "--font-inter" });
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Ataur Agency — Website & App Development, Digital Marketing, AI Automation & Micro-Apps",
    template: "%s | Ataur Agency",
  },
  description:
    "Ataur Agency builds custom Next.js websites, mobile & web apps, ROI-focused SEO & performance marketing campaigns, AI/n8n automations, and installable PWA micro-apps from Ranchi & Bokaro, Jharkhand for India & global brands.",
  keywords: [
    "Ataur Agency",
    "Website Development Ranchi Bokaro Jharkhand",
    "Next.js Web Application Development India",
    "Digital Marketing Agency Jharkhand",
    "SEO and Performance Marketing Agency",
    "AI Automation n8n Workflows",
    "Ataur Apps Marketplace",
    "PWA Utility Apps India",
  ],
  authors: [{ name: FOUNDER_NAME, url: SITE_URL }],
  creator: FOUNDER_NAME,
  publisher: BRAND_NAME,
  openGraph: {
    title:
      "Ataur Agency — Website & App Development, Digital Marketing, AI Automation & Micro-Apps",
    description:
      "Full-stack Next.js web & app development, SEO & performance marketing, AI automation, and 10 installable SaaS micro-apps.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    images: [
      {
        url: `${SITE_URL}/og`,
        width: 1200,
        height: 630,
        alt: "Ataur Agency — Digital Marketing, Web Development & AI Automation",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ataur Agency | Web Development, Digital Marketing & AI Automation",
    description:
      "Custom Next.js websites, SEO, performance ads, AI automation, and 10 installable PWA micro-apps.",
    images: [`${SITE_URL}/og`],
    creator: "@ataurway",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-site-verification-code",
  },
};

import WhatsAppButton from "@/components/WhatsAppButton";
import ChatbotWrapper from "@/components/ChatbotWrapper";
import OrganizationSchema from "@/components/OrganizationSchema";
import DynamicBreadcrumb from "@/components/DynamicBreadcrumb";
import Script from "next/script";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <OrganizationSchema />
      </head>
      <body
        className={`${interAccess.variable} ${plusJakartaSans.variable} font-sans antialiased`}
      >
        <div id="google_translate_element" style={{ display: "none" }}></div>
        <Script id="google-translate-init" strategy="afterInteractive">
          {`
            function googleTranslateElementInit() {
              new google.translate.TranslateElement({pageLanguage: 'en', autoDisplay: false}, 'google_translate_element');
            }
          `}
        </Script>
        <Script
          src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
        {children}
        <DynamicBreadcrumb />
        <WhatsAppButton />
        <ChatbotWrapper />
      </body>
    </html>
  );
}
