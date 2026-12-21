"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/agencyData";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-slate-50 dark:bg-[#070b18] text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
              Portfolio & Case Studies
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Verified Platforms & Products We Built
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              A focused selection of client builds, hospitality platforms, and internal software products—with clear scope and verified tech stacks.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              href="/case-studies"
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
            >
              View Case Studies
            </Link>
            <Link
              href="/projects"
              className="px-5 py-3 rounded-xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/15 text-xs font-bold"
            >
              All Projects
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="rounded-3xl bg-white dark:bg-[#0b1224] border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between shadow-sm hover:border-blue-500/40 transition-all"
            >
              <div>
                <div className="relative h-52 bg-slate-900 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={
                      project.imageFit === "contain"
                        ? "object-contain p-8 bg-slate-900"
                        : "object-cover"
                    }
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur text-[10px] font-bold uppercase tracking-wider text-blue-300 border border-white/15">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-black">{project.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs pt-2 border-t border-slate-100 dark:border-white/10">
                    <p>
                      <span className="font-bold text-slate-500 dark:text-slate-400">Problem: </span>
                      <span className="text-slate-700 dark:text-slate-300">{project.problem}</span>
                    </p>
                    <p>
                      <span className="font-bold text-blue-600 dark:text-blue-400">Solution: </span>
                      <span className="text-slate-700 dark:text-slate-200">{project.solution}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 dark:bg-white/[0.02] border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1 hover:underline"
                >
                  Read Case Study <ArrowRight size={13} />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 hover:text-blue-600"
                  >
                    Live Website <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
