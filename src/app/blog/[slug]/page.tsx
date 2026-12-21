import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { ArrowLeft } from "lucide-react";
import { BLOG_ARTICLES } from "@/lib/agencyData";
import { FOUNDER_NAME, ORG_ID, SITE_URL, buildPageMetadata } from "@/lib/seo-config";

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "Blog post not found.",
      canonicalPath: `/blog/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    canonicalPath: `/blog/${article.slug}`,
    keywords: [article.category, "Ataur Agency Blog"],
    ogImage: `${SITE_URL}/og`,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        datePublished: article.publishedAt,
        author: { "@type": "Person", name: FOUNDER_NAME },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `${SITE_URL}/blog/${article.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <JsonLd data={schema} />
      <Navbar />
      <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto space-y-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={14} /> Back to Blog
        </Link>

        <article className="space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {article.category} • {article.readTime} • {article.publishedAt}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              {article.title}
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-white/10">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2">
                <h2 className="text-xl font-bold">{sec.heading}</h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </article>

        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-semibold">
            Want to implement this architecture for your business?
          </p>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold w-fit"
          >
            Book a Free Consultation
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
