import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { CheckCircle2, ExternalLink, ArrowRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Case Studies — Architecture, Problem Solving & Verified Builds",
  description:
    "Detailed breakdown of client projects, hospitality platforms, and internal software products built by Ataur Agency—covering challenges, technical solutions, and deliverables.",
  canonicalPath: "/case-studies",
  keywords: [
    "Ataur Agency Case Studies",
    "Next.js Project Case Studies",
    "MyNextTrip Case Study",
    "HotelUpWala Case Study",
    "Service247 Case Study",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function CaseStudiesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: `${SITE_URL}/case-studies`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <JsonLd data={schema} />
      <Navbar />
      <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
        <header className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Case Studies
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Problem, Architecture & Delivery Breakdown
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Each case study distinguishes client work from internal products and outlines the exact problem addressed, solution delivered, and verified stack.
          </p>
        </header>

        <div className="space-y-8">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 relative min-h-[220px] bg-slate-900">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className={
                    project.imageFit === "contain"
                      ? "object-contain p-8 bg-slate-900"
                      : "object-cover"
                  }
                />
              </div>
              <div className="lg:col-span-8 p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {project.category}
                    </span>
                    <h2 className="text-2xl font-black">{project.title}</h2>
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      Live Site <ExternalLink size={13} />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div>
                    <p className="font-bold text-slate-500 uppercase text-[10px] mb-1">
                      Business Problem
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-blue-600 dark:text-blue-400 uppercase text-[10px] mb-1">
                      Solution Delivered
                    </p>
                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2 text-xs">
                  {project.deliverables.map((d) => (
                    <span key={d} className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                      <CheckCircle2 size={13} className="text-emerald-500" /> {d}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[11px] font-bold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1 hover:underline"
                  >
                    Full Detail Page <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
