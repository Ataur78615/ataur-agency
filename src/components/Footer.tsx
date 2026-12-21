"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#040711] text-white pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center space-x-3 w-fit">
              <div className="w-11 h-11 rounded-xl overflow-hidden border border-blue-500/40 bg-white/5">
                <Image
                  src="/img/brand-logo.jpg"
                  alt="Ataur Agency Official Logo"
                  width={44}
                  height={44}
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight block">
                  ATAUR <span className="text-blue-400">AGENCY</span>
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  We Build. We Automate. We Grow.
                </span>
              </div>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Premium digital growth and technology partner helping ambitious businesses across India, the USA, the UK, UAE, Australia, and Canada build high-performance websites, AI automations, and scalable software.
            </p>

            <div className="space-y-1.5 text-sm text-slate-300">
              <p>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/917250570798?text=Hello%20Ataur%20Agency%2C%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 font-bold hover:underline"
                >
                  +91 7250570798
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:atauragency@gmail.com"
                  className="text-blue-400 font-semibold hover:underline"
                >
                  atauragency@gmail.com
                </a>
              </p>
              <p>
                Website:{" "}
                <a href="https://atauragency.in/" className="text-slate-300 hover:underline">
                  https://atauragency.in/
                </a>
              </p>
            </div>
          </div>

          {/* Main Services */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Main Services
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li><Link href="/services/web-development" className="hover:text-white transition-colors">Web Development</Link></li>
              <li><Link href="/services/digital-marketing" className="hover:text-white transition-colors">Digital Marketing</Link></li>
              <li><Link href="/services/seo" className="hover:text-white transition-colors">SEO & AEO Strategy</Link></li>
              <li><Link href="/services/ai-automation" className="hover:text-white transition-colors">AI & n8n Automation</Link></li>
              <li><Link href="/services/whatsapp-automation" className="hover:text-white transition-colors">WhatsApp Automation</Link></li>
              <li><Link href="/services/ecommerce-development" className="hover:text-white transition-colors">E-commerce Development</Link></li>
              <li><Link href="/services/custom-software-development" className="hover:text-white transition-colors">Custom CRM & SaaS</Link></li>
              <li><Link href="/services/cybersecurity" className="hover:text-white transition-colors">Cybersecurity Audits</Link></li>
            </ul>
          </div>

          {/* Industry Solutions */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Industries & Regions
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li><Link href="/industries/hospitality" className="hover:text-white transition-colors">Hotels & Hospitality</Link></li>
              <li><Link href="/industries/healthcare" className="hover:text-white transition-colors">Healthcare & Clinics</Link></li>
              <li><Link href="/industries/education" className="hover:text-white transition-colors">Education & Institutes</Link></li>
              <li><Link href="/industries/ecommerce" className="hover:text-white transition-colors">E-commerce & Retail</Link></li>
              <li><Link href="/industries/startups" className="hover:text-white transition-colors">Startups & SaaS</Link></li>
              <li className="pt-2 border-t border-white/10"><Link href="/india" className="hover:text-white transition-colors">India</Link> • <Link href="/usa" className="hover:text-white transition-colors">USA</Link> • <Link href="/uk" className="hover:text-white transition-colors">UK</Link></li>
              <li><Link href="/uae" className="hover:text-white transition-colors">UAE</Link> • <Link href="/australia" className="hover:text-white transition-colors">Australia</Link></li>
            </ul>
          </div>

          {/* Important Pages & Social */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Company & Legal
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/apps" className="hover:text-white transition-colors">Apps Marketplace</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog & Insights</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            </ul>

            <div className="flex flex-wrap gap-2 mt-5">
              {[
                { name: "LI", label: "LinkedIn", link: "https://www.linkedin.com/in/md-ataur-ansari-b18790271/" },
                { name: "GH", label: "GitHub", link: "https://github.com/Ataur78615" },
                { name: "YT", label: "YouTube", link: "https://www.youtube.com/@Ataurtechbca" },
                { name: "IG", label: "Instagram", link: "https://www.instagram.com/ataurway/" },
                { name: "FB", label: "Facebook", link: "https://www.facebook.com/profile.php?id=100075557272259" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:bg-blue-600 flex items-center justify-center text-xs font-bold transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {currentYear} Ataur Agency. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms & Conditions</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
