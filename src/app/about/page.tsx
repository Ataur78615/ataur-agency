import Navbar from "@/components/Navbar";
import About from "@/components/About";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import { Metadata } from "next";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const aboutFaqs = [
  {
    question: "Who is the founder of Ataur Agency?",
    answer:
      "Ataur Agency was founded by MD Ataur Ansari, a full-stack web developer and digital growth strategist focused on Next.js web platforms, AI workflow automation, and performance marketing.",
  },
  {
    question: "Where is Ataur Agency based and who do you serve?",
    answer:
      "Ataur Agency operates from Ranchi and Bokaro in Jharkhand, India, and works remotely with businesses across India, the United States, the United Kingdom, the UAE, Australia, and Canada.",
  },
  {
    question: "What makes Ataur Agency different from template freelancers?",
    answer:
      "We combine custom Next.js and TypeScript engineering with n8n workflow automation and conversion-tracked performance marketing under clear milestone delivery—with zero bloated page builders or hidden lock-ins.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "About Ataur Agency — Technology & Digital Growth Partner",
  description:
    "Learn about Ataur Agency, founded by MD Ataur Ansari—delivering custom websites, AI automation, digital marketing, and business software for India and global markets.",
  canonicalPath: "/about",
  keywords: [
    "About Ataur Agency",
    "MD Ataur Ansari",
    "Website Development Company Jharkhand",
    "International Digital Growth Agency",
  ],
  ogImage: `${SITE_URL}/og`,
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white">
      <Navbar />
      <main className="pt-28">
        <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            We Build. We Automate. We Grow.
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3 mb-4">
            About Ataur Agency
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Helping ambitious businesses turn ideas into fast web software, intelligent automation, and measurable customer acquisition.
          </p>
        </header>
        <About />
        <ProcessSection />
        <FAQSection
          faqs={aboutFaqs}
          title="About Ataur Agency FAQs"
          subtitle="Direct answers about our leadership, global delivery, and engineering stack"
        />
      </main>
      <Footer />
    </div>
  );
}
