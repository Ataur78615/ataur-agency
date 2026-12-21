"use client";

import Image from "next/image";
import Link from "next/link";

const verifiedBrands = [
  { name: "MyNextTrip", src: "/img/mynexttrip-logo.jpg", href: "/projects/my-next-trip" },
  { name: "HotelUpWala", src: "/img/hotel-up-wala-logo.jpeg", href: "/projects/hotel-up-wala" },
  { name: "Service247", src: "/img/service247-logo.png", href: "/projects/service-247" },
  { name: "AI Scam Checker", src: "/assets/icon.png", href: "/projects/ai-scam-checker" },
  { name: "Invest Secure", src: "/img/invest-secure.png", href: "/projects/invest-secure" },
];

export default function TrustBar() {
  return (
    <section
      aria-label="Featured Client Platforms and Products"
      className="py-10 bg-slate-50/70 dark:bg-white/[0.02] border-y border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400 mb-6">
          Verified Platforms & Products Engineered by Ataur Agency
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {verifiedBrands.map((brand) => (
            <Link
              key={brand.name}
              href={brand.href}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 hover:border-blue-500/40 transition-all group"
            >
              <div className="w-10 h-10 relative rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                <Image
                  src={brand.src}
                  alt={`${brand.name} logo`}
                  fill
                  sizes="40px"
                  className="object-contain p-1.5"
                />
              </div>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
