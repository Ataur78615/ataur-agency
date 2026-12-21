import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { ArrowRight, ExternalLink, Layers } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio & Verified Projects",
  description:
    "Explore genuine client platforms and internal products built by Ataur Agency: MyNextTrip, HotelUpWala, Stayzzy Bloom, Service247, AI Scam Checker, and Invest Secure.",
  canonicalPath: "/projects",
  keywords: [
    "Ataur Agency Portfolio",
    "Next.js Case Studies India",
    "Hotel Booking Website Portfolio",
    "MyNextTrip",
    "HotelUpWala",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function ProjectsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Ataur Agency Portfolio & Projects",
        url: `${SITE_URL}/projects`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: PORTFOLIO_PROJECTS.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.title,
            url: `${SITE_URL}/projects/${p.slug}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Portfolio",
            item: `${SITE_URL}/projects`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <JsonLd data={schema} />
      <Navbar />
      <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <header className="max-w-3xl mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            <Layers size={14} /> Selected Work
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3 mb-4">
            Genuine Platforms & Products Built by Ataur Agency
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Every project below reflects real client builds or internal products with clear scope, verified technology stacks, and transparent distinctions between client work and internal software.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between hover:border-blue-500/40 transition-all"
            >
              <div>
                <div className="relative h-52 bg-slate-900 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={
                      project.imageFit === "contain"
                        ? "object-contain p-8 bg-slate-900"
                        : "object-cover"
                    }
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur text-[11px] font-bold text-blue-300 border border-white/15">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h2 className="text-xl font-black">{project.title}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[11px] font-bold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1 hover:underline"
                >
                  Case Study <ArrowRight size={14} />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 hover:text-blue-600"
                  >
                    Live Site <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
