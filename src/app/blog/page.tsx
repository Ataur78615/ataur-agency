import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { ArrowRight, BookOpen } from "lucide-react";
import { BLOG_ARTICLES } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog & Insights — Web Engineering, SEO, AEO & AI Automation",
  description:
    "Practical guides on Next.js performance, n8n WhatsApp automation, and Answer Engine Optimization (AEO/GEO) written by Ataur Agency.",
  canonicalPath: "/blog",
  keywords: [
    "Ataur Agency Blog",
    "Next.js Performance Guide",
    "n8n WhatsApp Automation",
    "AEO GEO Checklist",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function BlogIndexPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Ataur Agency Blog & Insights",
    url: `${SITE_URL}/blog`,
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <JsonLd data={schema} />
      <Navbar />
      <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
        <header className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            <BookOpen size={14} /> Engineering & Growth Insights
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Practical Guides on Web Systems, Automation & Search
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Actionable technical notes from our delivery team—without fluff or inflated marketing hype.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_ARTICLES.map((post) => (
            <article
              key={post.slug}
              className="p-6 rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex flex-col justify-between space-y-5 hover:border-blue-500/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span className="text-blue-600 dark:text-blue-400 uppercase">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-xl font-black leading-snug">{post.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1.5 hover:underline"
              >
                Read Article <ArrowRight size={13} />
              </Link>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
