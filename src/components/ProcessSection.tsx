"use client";

const steps = [
  {
    num: "01",
    title: "Discover",
    desc: "Understand your business model, target customers, existing bottlenecks, and technical requirements through a focused consultation.",
  },
  {
    num: "02",
    title: "Strategize",
    desc: "Prepare a clear solution architecture, defined scope, realistic delivery timeline, and transparent quotation.",
  },
  {
    num: "03",
    title: "Build",
    desc: "Design, engineer, integrate automations, and test across desktop and mobile devices with staging checkpoints.",
  },
  {
    num: "04",
    title: "Launch & Grow",
    desc: "Deploy to production with SEO and tracking foundations, monitor performance, and support ongoing iterations.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="py-24 bg-white dark:bg-[#050816] text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            A Structured Four-Step Delivery Process
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Predictable communication, clean milestones, and production QA from discovery to post-launch support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="p-6 rounded-3xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-3"
            >
              <span className="text-3xl font-black text-blue-600 dark:text-blue-400 font-mono">
                {step.num}
              </span>
              <h3 className="text-xl font-black">{step.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
