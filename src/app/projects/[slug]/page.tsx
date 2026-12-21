import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/agencyData";
import { ORG_ID, SITE_URL, buildPageMetadata } from "@/lib/seo-config";

export async function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "Case study not found.",
      canonicalPath: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${project.title} — ${project.category} Case Study`,
    description: project.shortDescription,
    canonicalPath: `/projects/${project.slug}`,
    keywords: [project.title, project.category, ...project.tech, "Ataur Agency"],
    ogImage: `${SITE_URL}/og`,
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.shortDescription,
        url: `${SITE_URL}/projects/${project.slug}`,
        creator: { "@id": ORG_ID },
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
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${SITE_URL}/projects/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <JsonLd data={schema} />
      <Navbar />
      <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={14} /> Back to Portfolio
        </Link>

        <article className="rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 overflow-hidden">
          <div className="relative h-72 sm:h-96 bg-slate-900">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className={
                project.imageFit === "contain"
                  ? "object-contain p-10 bg-slate-900"
                  : "object-cover"
              }
            />
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold">
                  {project.category}
                </span>
                <h1 className="text-3xl sm:text-5xl font-black mt-3">
                  {project.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-3 max-w-2xl">
                  {project.shortDescription}
                </p>
              </div>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-2 shrink-0"
                >
                  Visit Live Website <ExternalLink size={14} />
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-2">
                <h2 className="text-sm font-black uppercase tracking-wider text-slate-500">
                  The Business Challenge
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.problem}
                </p>
              </section>
              <section className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-2">
                <h2 className="text-sm font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Solution Delivered
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.solution}
                </p>
              </section>
            </div>

            <section className="space-y-3">
              <h2 className="text-lg font-black">Key Deliverables</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.deliverables.map((d) => (
                  <div
                    key={d}
                    className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-start gap-2.5 text-xs font-semibold"
                  >
                    <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-black">Verified Technology Stack</h2>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3.5 py-1.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </section>

            <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold"
              >
                Book a Free Consultation
              </Link>
              <Link
                href="/case-studies"
                className="px-6 py-3 rounded-xl bg-slate-200 dark:bg-white/10 text-xs font-bold"
              >
                View All Case Studies
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
