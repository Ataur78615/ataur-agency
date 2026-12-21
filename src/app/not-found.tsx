import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050816] text-slate-900 dark:text-white flex flex-col justify-between">
      <Navbar />
      <main className="pt-36 pb-24 px-4 text-center max-w-xl mx-auto space-y-5">
        <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
          404 — Page Not Found
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          The page may have moved or been updated. Explore our services, portfolio, or apps marketplace below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-5 py-3 rounded-xl bg-blue-600 text-white text-xs font-bold inline-flex items-center gap-2"
          >
            <ArrowLeft size={14} /> Return Home
          </Link>
          <Link
            href="/services"
            className="px-5 py-3 rounded-xl border border-slate-300 dark:border-white/15 text-xs font-bold"
          >
            Explore Services
          </Link>
          <Link
            href="/apps"
            className="px-5 py-3 rounded-xl border border-slate-300 dark:border-white/15 text-xs font-bold"
          >
            Apps Marketplace
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
