import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Metadata } from "next";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Book a Free Consultation",
  description:
    "Request a custom project quotation or book a free consultation with Ataur Agency for web development, digital marketing, AI automation, or cybersecurity.",
  canonicalPath: "/contact",
  keywords: [
    "Contact Ataur Agency",
    "Book Free Web Development Consultation",
    "Request Software Quote India",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ service?: string; country?: string }>;
}) {
  const sp = searchParams ? await searchParams : {};
  const defaultService =
    typeof sp?.service === "string" && sp.service.trim()
      ? sp.service.trim()
      : undefined;
  const defaultCountry =
    typeof sp?.country === "string" && sp.country.trim()
      ? sp.country.trim()
      : undefined;

  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <Navbar />
      <main className="pt-28">
        <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Consultation & Quotations
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3 mb-3">
            Contact Ataur Agency
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Share your goals below or connect directly on WhatsApp (+91 7250570798) and email (atauragency@gmail.com).
          </p>
        </header>
        <Contact defaultService={defaultService} defaultCountry={defaultCountry} />
      </main>
      <Footer />
    </div>
  );
}
