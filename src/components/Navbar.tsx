"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Moon, Sun, Menu, X, Globe, ChevronDown, ArrowRight } from "lucide-react";

function applyGoogleTranslateLanguage(langCode: string) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const domain = window.location.hostname;
  document.cookie = `googtrans=/en/${langCode}; path=/;`;
  if (domain !== "localhost") {
    document.cookie = `googtrans=/en/${langCode}; path=/; domain=${domain};`;
  }
  window.location.reload();
}

function subscribeNoop() {
  return () => {};
}

function getLangSnapshot() {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/googtrans=\/[a-zA-Z-]+\/([a-zA-Z-]+)/);
  return match?.[1] || "en";
}

function subscribeTheme(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener("ataur-theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("ataur-theme-change", callback);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  if (typeof window === "undefined") return "dark";
  return localStorage.getItem("theme") === "light" ? "light" : "dark";
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const currentLang = useSyncExternalStore(subscribeNoop, getLangSnapshot, () => "en");
  const theme = useSyncExternalStore<"light" | "dark">(
    subscribeTheme,
    getThemeSnapshot,
    () => "dark"
  );

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "Hindi" },
    { code: "ar", name: "Arabic" },
    { code: "es", name: "Spanish" },
    { code: "fr", name: "French" },
  ];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const changeLanguage = (langCode: string) => {
    setIsLangOpen(false);
    setIsOpen(false);
    applyGoogleTranslateLanguage(langCode);
  };

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 160) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.dispatchEvent(new Event("ataur-theme-change"));
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/industries", label: "Industries" },
    { href: "/projects", label: "Portfolio" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/pricing", label: "Pricing" },
    { href: "/apps", label: "Apps" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <motion.header
      variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.28, ease: "easeInOut" }}
      className="fixed top-0 w-full z-50 px-3 sm:px-5 pt-3"
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto backdrop-blur-xl bg-white/90 dark:bg-[#070b18]/90 border border-slate-200/80 dark:border-white/10 rounded-2xl shadow-lg"
      >
        <div className="px-4 py-2 flex justify-between items-center h-16">
          <Link href="/" className="group flex items-center shrink-0">
            <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-blue-500/60 shadow-sm">
              <Image
                src="/img/brand-logo.jpg"
                alt="Ataur Agency Official Logo"
                width={36}
                height={36}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="ml-2.5 text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white">
              ATAUR <span className="text-blue-600 dark:text-blue-400">AGENCY</span>
            </span>
          </Link>

          <div className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-2.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden xl:flex items-center space-x-2.5 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1 p-2 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Select Language"
              >
                <Globe size={17} />
                <ChevronDown size={13} className={isLangOpen ? "rotate-180 transition-transform" : "transition-transform"} />
              </button>
              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-[120%] right-0 min-w-[160px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl shadow-xl py-1.5 z-50 flex flex-col"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => changeLanguage(lang.code)}
                        className={`px-4 py-2 text-left text-xs font-semibold hover:bg-blue-50 dark:hover:bg-blue-500/10 ${
                          currentLang === lang.code
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20 transition-all whitespace-nowrap"
            >
              Book a Free Consultation <ArrowRight size={14} />
            </Link>
          </div>

          <div className="xl:hidden flex items-center space-x-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden border-t border-slate-200 dark:border-white/10 overflow-hidden"
            >
              <div className="px-4 py-5 space-y-1.5 max-h-[80vh] overflow-y-auto">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-blue-500/10 rounded-xl"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-col gap-2">
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-3 rounded-xl bg-blue-600 text-white text-center text-sm font-bold"
                  >
                    Book a Free Consultation
                  </Link>
                  <div className="flex justify-between items-center pt-1 text-xs text-slate-500">
                    <Link href="/blog" onClick={() => setIsOpen(false)} className="hover:text-blue-500">
                      Blog & Insights
                    </Link>
                    <Link href="/admin/login" onClick={() => setIsOpen(false)} className="hover:text-blue-500">
                      Admin Portal
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
