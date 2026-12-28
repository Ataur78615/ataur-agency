export type ProjectCategory =
  | "Client Project"
  | "Internal Product"
  | "Hospitality Platform";

export interface PortfolioProject {
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  problem: string;
  solution: string;
  deliverables: string[];
  tech: string[];
  image: string;
  imageFit?: "cover" | "contain";
  liveUrl?: string;
  accentGradient: string;
}

/**
 * Verified retained portfolio & product entries.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "my-next-trip",
    title: "MyNextTrip",
    category: "Client Project",
    shortDescription:
      "Curated travel and holiday booking web portal built for high-conversion trip discovery.",
    problem:
      "Travel buyers needed a clear, fast web platform to browse curated holiday packages and submit booking inquiries without confusing navigation.",
    solution:
      "Engineered a responsive Next.js travel portal with structured package pages, streamlined inquiry flows, and mobile-first UX.",
    deliverables: [
      "Custom travel showcase & package architecture",
      "Responsive mobile-first UI",
      "Search-friendly page metadata & fast loading",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/img/mynexttrip-logo.jpg",
    liveUrl: "https://www.mynexttrip.in/",
    accentGradient: "from-sky-500 to-blue-700",
  },
  {
    slug: "hotel-up-wala",
    title: "HotelUpWala",
    category: "Hospitality Platform",
    shortDescription:
      "Direct hotel listing and room reservation portal engineered with Next.js and TypeScript.",
    problem:
      "Regional hotels relied heavily on fragmented manual phone inquiries and lacked a unified online listing and direct reservation flow.",
    solution:
      "Built a dedicated hospitality web platform enabling structured property listings, room showcase pages, and direct guest booking inquiries.",
    deliverables: [
      "Hotel listing & booking web application",
      "Property detail pages & inquiry routing",
      "SEO-structured hospitality layouts",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/img/hotel-up-wala-logo.jpeg",
    liveUrl: "https://www.hotelupwala.com/",
    accentGradient: "from-blue-600 to-indigo-700",
  },
  {
    slug: "stayzzy-bloom",
    title: "Stayzzy Bloom",
    category: "Hospitality Platform",
    shortDescription:
      "Modern hospitality website focused on clean room presentation and mobile booking UX.",
    problem:
      "Boutique hospitality brands require fast, trustworthy web experiences on mobile devices where most travel searches originate.",
    solution:
      "Designed and developed a clean Next.js + TypeScript hospitality experience featuring clear room highlights and frictionless contact CTAs.",
    deliverables: [
      "Responsive hospitality storefront",
      "Room & amenity showcase modules",
      "Mobile-first reservation inquiry flow",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/img/Ataur Agency slider 1.jpg",
    accentGradient: "from-indigo-600 to-blue-800",
  },
  {
    slug: "service-247",
    title: "Service247",
    category: "Client Project",
    shortDescription:
      "Multi-brand appliance repair and service booking portal for regional customers.",
    problem:
      "Homeowners struggled to locate trustworthy, structured service booking for major appliance brands online.",
    solution:
      "Delivered a clear, high-speed service booking portal built with Next.js, TypeScript, and mobile-ready enquiry workflows.",
    deliverables: [
      "Service category & booking web portal",
      "Direct call & enquiry conversion funnels",
      "Local SEO structure for regional search",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/img/service247-logo.png",
    liveUrl: "https://www.service247.store/",
    accentGradient: "from-blue-700 to-slate-900",
  },
  {
    slug: "ai-scam-checker",
    title: "AI Scam Checker",
    category: "Internal Product",
    shortDescription:
      "AI-assisted web utility built to analyze suspicious URLs and messaging patterns.",
    problem:
      "Everyday internet users face phishing links and fraudulent websites and need a simple pre-check utility before sharing sensitive details.",
    solution:
      "Built an accessible web application analyzing URL structures and suspicious content signals with clear risk explanations.",
    deliverables: [
      "URL & content analysis interface",
      "Fast Next.js frontend & risk summary UI",
      "Educational safety guidance",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/assets/icon.png",
    imageFit: "contain",
    liveUrl: "https://www.aiscamchecker.in/",
    accentGradient: "from-blue-600 to-indigo-900",
  },
  {
    slug: "invest-secure",
    title: "Invest Secure",
    category: "Client Project",
    shortDescription:
      "Clean wealth management and financial planning web interface focused on clarity and trust.",
    problem:
      "Financial platforms often overwhelm first-time visitors with cluttered tables instead of clear, structured guidance.",
    solution:
      "Crafted a structured, trust-focused web interface organizing financial strategies and onboarding flows cleanly.",
    deliverables: [
      "Trust-oriented financial web UI",
      "Responsive landing & strategy sections",
      "Clear enquiry & onboarding journeys",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/img/invest-secure.png",
    liveUrl: "https://www.investsecure.live/",
    accentGradient: "from-emerald-600 to-teal-800",
  },
];

export interface ServiceDivision {
  id: string;
  divisionNumber: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    slug: string;
    summary: string;
  }[];
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: "technology",
    divisionNumber: "01",
    title: "Technology & Software Development",
    subtitle:
      "Fast, maintainable web applications, business software, and custom platforms built on modern architectures.",
    items: [
      {
        name: "Business Website Development",
        slug: "/services/web-development",
        summary: "Fast, conversion-focused corporate and brand websites.",
      },
      {
        name: "Next.js & React Development",
        slug: "/services/nextjs-web-development",
        summary: "SSR/SSG web apps engineered for Core Web Vitals and SEO.",
      },
      {
        name: "E-commerce Development",
        slug: "/services/ecommerce-development",
        summary: "Custom storefronts, checkout flows, and Razorpay/Stripe setups.",
      },
      {
        name: "Custom CRM & ERP Development",
        slug: "/services/custom-software-development",
        summary: "Tailored internal operations, lead pipelines, and billing tools.",
      },
      {
        name: "SaaS Application Development",
        slug: "/services/custom-software-development",
        summary: "Multi-tenant SaaS products with auth, subscriptions, and analytics.",
      },
      {
        name: "Hotel Booking Systems",
        slug: "/services/web-development",
        summary: "Direct room booking portals reducing OTA commission dependency.",
      },
      {
        name: "Admin Dashboards & Business Systems",
        slug: "/services/enterprise-systems",
        summary: "Role-based access control (RBAC) portals and reporting suites.",
      },
      {
        name: "API Development & Integration",
        slug: "/services/custom-software-development",
        summary: "Secure REST APIs, payment webhooks, and third-party sync.",
      },
      {
        name: "Progressive Web Applications (PWA)",
        slug: "/apps",
        summary: "Installable offline-capable mobile & desktop web apps.",
      },
    ],
  },
  {
    id: "growth",
    divisionNumber: "02",
    title: "Digital Growth & Marketing",
    subtitle:
      "Measurable customer acquisition across search engines, local maps, paid advertising, and creative video.",
    items: [
      {
        name: "Search Engine Optimization (SEO)",
        slug: "/services/seo",
        summary: "Technical SEO, schema markup, and search-intent content architecture.",
      },
      {
        name: "Local SEO & Google Business Profile",
        slug: "/services/google-business-profile",
        summary: "Google Maps visibility, NAP consistency, and local citations.",
      },
      {
        name: "Google Ads & Meta Ads",
        slug: "/services/performance-marketing",
        summary: "Intent-driven Search, Shopping, Facebook, and Instagram ad campaigns.",
      },
      {
        name: "Lead Generation & Performance Marketing",
        slug: "/services/digital-marketing",
        summary: "Full-funnel conversion tracking with GA4 and Meta CAPI.",
      },
      {
        name: "Social Media Management",
        slug: "/services/social-media-handling",
        summary: "Consistent editorial calendars, brand design, and audience growth.",
      },
      {
        name: "UGC & CGI Video Ads",
        slug: "/services/ugc-cgi-ads",
        summary: "Scroll-stopping creative video assets for modern ad feeds.",
      },
      {
        name: "Content Strategy (AEO & GEO)",
        slug: "/services/seo",
        summary: "Answer-first copy structured for search and AI assistants.",
      },
    ],
  },
  {
    id: "automation-security",
    divisionNumber: "03",
    title: "AI Automation & Cybersecurity",
    subtitle:
      "Eliminate manual lead follow-up delays and harden web applications through authorized security reviews.",
    items: [
      {
        name: "AI WhatsApp Automation",
        slug: "/services/whatsapp-automation",
        summary: "Instant automated replies, qualification, and booking routing.",
      },
      {
        name: "n8n Workflow Automation",
        slug: "/services/ai-automation",
        summary: "Custom self-hosted or cloud n8n pipelines across CRM and email.",
      },
      {
        name: "AI Customer Support & Lead Follow-ups",
        slug: "/services/ai-n8n-lead-automation",
        summary: "24/7 intelligent enquiry triage and CRM follow-up sequences.",
      },
      {
        name: "Business Process Automation",
        slug: "/services/business-process-automation",
        summary: "Automated invoicing, notifications, and spreadsheet/DB syncing.",
      },
      {
        name: "Authorized Website Security Audits",
        slug: "/services/cybersecurity",
        summary: "Pre-authorized code, header, auth, and configuration reviews.",
      },
      {
        name: "Authorized Penetration Testing",
        slug: "/services/penetration-testing",
        summary: "Scoped OWASP security testing with written authorization.",
      },
      {
        name: "Website Security Hardening",
        slug: "/services/website-security-hardening",
        summary: "Input validation, rate limiting, and session security fixes.",
      },
    ],
  },
];

export interface ServiceDetailSpec {
  slug: string;
  title: string;
  division: string;
  headline: string;
  description: string;
  benefits: string[];
  deliverables: string[];
  technologies: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_PAGES_DATA: Record<string, ServiceDetailSpec> = {
  "web-development": {
    slug: "web-development",
    title: "Business Website & Next.js Web Development",
    division: "Technology & Software Development",
    headline: "High-Performance Websites Built for Speed, Trust, and Conversions",
    description:
      "We design and build custom Next.js, TypeScript, and React websites tailored for businesses in India, the UAE, the UK, the US, Australia, and Canada—focused on Core Web Vitals, clean UX, and qualified lead capture.",
    benefits: [
      "Fast server-rendered pages engineered for mobile and desktop performance",
      "Clean technical SEO structure, semantic HTML, and schema markup out of the box",
      "Direct integration with enquiry forms, WhatsApp routing, and analytics",
      "Maintainable codebase with zero bloated page-builder plugins",
    ],
    deliverables: [
      "UI/UX wireframes and responsive mobile-first design",
      "Custom Next.js / React frontend & API routes",
      "Technical SEO metadata, XML sitemap, and structured data",
      "Enquiry form integration with database & email notifications",
      "Deployment setup and post-launch handover documentation",
    ],
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "MongoDB", "PostgreSQL"],
    faqs: [
      {
        question: "How much does website development cost in India?",
        answer:
          "A professional custom business website built with Next.js typically starts around ₹25,000–₹45,000 INR depending on page count, custom UI, CMS/admin needs, and integrations. Larger web apps and booking systems are quoted based on scoped deliverables.",
      },
      {
        question: "How long does it take to build a business website?",
        answer:
          "Most custom company websites take 2 to 4 weeks from discovery and content alignment through design, development, QA testing, and production deployment.",
      },
      {
        question: "Do you develop hotel booking websites?",
        answer:
          "Yes. We build direct hotel booking and property showcase websites with room galleries, availability inquiry flows, WhatsApp booking triggers, and local SEO structure.",
      },
    ],
  },
  "digital-marketing": {
    slug: "digital-marketing",
    title: "Digital Growth & Performance Marketing",
    division: "Digital Growth & Marketing",
    headline: "Targeted Paid Acquisition & Conversion Funnels That Drive Qualified Leads",
    description:
      "We plan, launch, and optimize Google Ads, Meta Ads, and conversion landing pages with accurate GA4 and server-side tracking so your marketing budget focuses on measurable enquiries.",
    benefits: [
      "Audience targeting aligned to buyer intent across search and social feeds",
      "Dedicated landing pages structured for clarity and fast mobile conversion",
      "Proper conversion tracking via GA4, Google Tag Manager, and Meta CAPI",
      "Transparent campaign reporting focused on cost per qualified lead",
    ],
    deliverables: [
      "Campaign strategy & audience/keyword research",
      "Ad copywriting & creative direction",
      "Conversion tracking & event instrumentation",
      "Ongoing bid, creative, and landing page optimization",
    ],
    technologies: ["Google Ads", "Meta Ads Manager", "GA4", "Google Tag Manager", "Meta CAPI"],
    faqs: [
      {
        question: "What is the difference between SEO and paid advertising?",
        answer:
          "Paid advertising (Google & Meta Ads) places your offer in front of buyers immediately while ad spend is active, whereas SEO improves your website's organic visibility over time for compounding search traffic.",
      },
      {
        question: "Does Ataur Agency manage ad spend directly or does the client pay platforms?",
        answer:
          "Ad spend is billed directly to your own Google Ads or Meta Ads account for complete billing transparency; our agency fee covers strategy, setup, tracking, and optimization.",
      },
    ],
  },
  seo: {
    slug: "seo",
    title: "Search Engine Optimization (SEO), AEO & GEO",
    division: "Digital Growth & Marketing",
    headline: "Technical SEO & Answer Engine Optimization Built for Long-Term Visibility",
    description:
      "We audit and rebuild your site architecture, metadata, internal linking, structured data, and question-and-answer content so search engines and AI platforms accurately understand and recommend your business.",
    benefits: [
      "Clean crawlability, canonical hierarchy, XML sitemaps, and Core Web Vitals",
      "Validated JSON-LD structured data (Organization, Service, FAQPage, BreadcrumbList)",
      "Local SEO alignment for Ranchi, Bokaro, Jharkhand, and target cities",
      "AEO/GEO clarity so AI search tools parse your services accurately",
    ],
    deliverables: [
      "Comprehensive technical SEO & indexing audit",
      "On-page metadata, heading hierarchy, and internal link architecture",
      "JSON-LD schema implementation & validation",
      "Service & FAQ content structuring + Google Search Console setup",
    ],
    technologies: ["Next.js Metadata API", "JSON-LD", "Google Search Console", "GA4", "Bing Webmaster"],
    faqs: [
      {
        question: "Do you guarantee #1 Google rankings?",
        answer:
          "No ethical agency can guarantee specific Google rankings because search algorithms are controlled by search engines. We implement proven technical SEO, fast performance, and helpful content best practices to maximize your eligibility and visibility.",
      },
      {
        question: "What are AEO and GEO?",
        answer:
          "Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) structure your brand facts, FAQs, and schema markup so AI-assisted search tools and answer platforms can interpret and cite your services accurately.",
      },
    ],
  },
  "ai-automation": {
    slug: "ai-automation",
    title: "AI Automation & n8n Workflow Engineering",
    division: "AI Automation & Cybersecurity",
    headline: "Automate Lead Capture, CRM Syncing & Repetitive Operations 24/7",
    description:
      "We design reliable n8n workflows and AI-assisted business automations that connect your website forms, ads, WhatsApp, CRM, and billing tools—eliminating manual data entry and slow response times.",
    benefits: [
      "Instant automated lead routing from web forms and ad campaigns",
      "Lower ongoing software overhead using flexible n8n workflows",
      "Consistent CRM hygiene, notifications, and follow-up reminders",
      "Custom error handling and human-in-the-loop escalation",
    ],
    deliverables: [
      "Workflow audit & automation architecture map",
      "Production n8n workflows & webhook integrations",
      "AI classification/drafting nodes with safety guardrails",
      "Documentation & monitoring setup",
    ],
    technologies: ["n8n", "Node.js", "REST Webhooks", "OpenAI / Gemini APIs", "Google Workspace"],
    faqs: [
      {
        question: "How can AI automation help a business?",
        answer:
          "AI and workflow automation handle repetitive operational tasks—such as qualifying incoming leads, sending instant confirmations, updating CRM records, and routing support questions—freeing your team for high-value conversations.",
      },
      {
        question: "Why choose n8n over closed no-code tools?",
        answer:
          "n8n supports custom code nodes, complex branching, and self-hosting options, making it highly cost-effective and privacy-friendly as your workflow volume grows.",
      },
    ],
  },
  "whatsapp-automation": {
    slug: "whatsapp-automation",
    title: "AI WhatsApp Business Automation",
    division: "AI Automation & Cybersecurity",
    headline: "Respond to Every WhatsApp Enquiry Instantly with Structured Flows",
    description:
      "Connect your website, Google Ads, and Meta Lead forms directly to structured WhatsApp workflows for instant greeting, requirement collection, brochure sharing, and team handoff.",
    benefits: [
      "Zero delayed responses when prospects enquire outside office hours",
      "Structured qualification capturing service, budget, and timeline",
      "Seamless handoff to human sales reps inside your CRM or sheet",
      "Compliant opt-in messaging flows",
    ],
    deliverables: [
      "WhatsApp flow design & message templates",
      "Webhook bridge from website/ads to WhatsApp provider",
      "Lead capture sync to Google Sheets / CRM / MongoDB",
      "Testing & team handover training",
    ],
    technologies: ["WhatsApp Business API", "n8n", "Next.js Webhooks", "Twilio / Meta Cloud API"],
    faqs: [
      {
        question: "What is WhatsApp business automation?",
        answer:
          "WhatsApp business automation connects official messaging APIs and workflow tools like n8n to automatically acknowledge new enquiries, collect project details, and notify your team without manual copy-pasting.",
      },
      {
        question: "Are WhatsApp API messaging fees included in development?",
        answer:
          "Development covers workflow architecture and integration. Official Meta/WhatsApp conversation or Twilio messaging charges are billed directly by the messaging provider based on usage.",
      },
    ],
  },
  "ecommerce-development": {
    slug: "ecommerce-development",
    title: "E-commerce & Online Storefront Development",
    division: "Technology & Software Development",
    headline: "Fast, Mobile-First E-commerce Platforms Built for Smooth Checkouts",
    description:
      "We develop custom e-commerce storefronts and digital product marketplaces with clean catalog filtering, Razorpay/Stripe server-verified payments, order management, and admin dashboards.",
    benefits: [
      "Sub-second product browsing with clean mobile checkout flows",
      "Server-verified Razorpay & international payment gateway integration",
      "Inventory, coupon, and order status management dashboards",
      "Schema-ready product pages for search visibility",
    ],
    deliverables: [
      "Catalog, cart, and responsive storefront UI",
      "Customer account, order history, and invoice generation",
      "Server-side payment verification & webhook handlers",
      "Admin product & order management console",
    ],
    technologies: ["Next.js", "TypeScript", "MongoDB", "Razorpay", "Stripe", "Tailwind CSS"],
    faqs: [
      {
        question: "Can you integrate Razorpay for India and Stripe for international cards?",
        answer:
          "Yes. We implement server-verified Razorpay checkouts for INR/UPI/cards in India and Stripe or multi-currency checkouts for international buyers.",
      },
      {
        question: "Do you build custom stores instead of slow heavy templates?",
        answer:
          "Yes. Using Next.js and clean database models gives you full control over checkout UX, speed, and custom business logic.",
      },
    ],
  },
  "custom-software-development": {
    slug: "custom-software-development",
    title: "Custom Software, CRM, ERP & SaaS Development",
    division: "Technology & Software Development",
    headline: "Tailored Business Applications Engineered Around Your Exact Workflow",
    description:
      "When off-the-shelf tools slow your team down, we architect custom CRMs, internal ERPs, multi-tenant SaaS applications, and secure REST APIs designed specifically around your operations.",
    benefits: [
      "Role-based access control (RBAC) isolating team and client data",
      "Unified dashboards replacing fragmented spreadsheets",
      "Scalable API architecture ready for web and mobile clients",
      "Full ownership of your custom application logic",
    ],
    deliverables: [
      "System architecture & database schema design",
      "Authenticated multi-role web application & admin portal",
      "Automated PDF/CSV reporting and API integrations",
      "QA testing, security review, and cloud deployment",
    ],
    technologies: ["Next.js", "Node.js", "TypeScript", "MongoDB", "PostgreSQL", "REST APIs"],
    faqs: [
      {
        question: "Can Ataur Agency build custom CRM software?",
        answer:
          "Yes. We build custom CRMs and internal management systems with lead stages, role-based permissions, automated follow-ups, invoicing, and reporting tailored to your business workflow.",
      },
      {
        question: "Do you sign NDAs and provide source code handover?",
        answer:
          "Yes. Client intellectual property and custom source code ownership are clearly defined in our project agreement prior to kickoff.",
      },
    ],
  },
  "ai-n8n-lead-automation": {
    slug: "ai-n8n-lead-automation",
    title: "AI Customer Support & Lead Follow-ups",
    division: "AI Automation & Cybersecurity",
    headline: "24/7 Intelligent Enquiry Triage & Multi-Channel Lead Follow-up Flows",
    description:
      "Deploy guarded AI support and n8n follow-up flows that answer verified FAQs round the clock, classify buyer readiness into Qualified or Booked stages, and route warm briefs cleanly to your team.",
    benefits: [
      "Zero lost leads outside regular office hours or weekends",
      "Consistent pre-qualification before human sales advisors join the thread",
      "Opt-in follow-up reminders pausing automatically once a call is booked",
      "Complete conversation context synced into CRM or Google Sheets",
    ],
    deliverables: [
      "Verified FAQ knowledge base & strict non-hallucination guardrails",
      "24/7 AI triage node + WhatsApp/web enquiry routing",
      "Qualified & Booked CRM stage synchronization",
      "Human handoff alerts & monitoring documentation",
    ],
    technologies: ["AI Agents", "WhatsApp Business API", "n8n", "Google Calendar", "Next.js", "CRM"],
    faqs: [
      {
        question: "Does AI Customer Support replace human staff completely?",
        answer:
          "No. AI handles initial triage, repetitive FAQs, and scheduling while routing nuanced or high-value enquiries cleanly to your team with full context.",
      },
      {
        question: "How do you prevent AI from making unauthorized price promises?",
        answer:
          "We pair strict prompt guardrails with verified pricing ranges and automatic human escalation triggers.",
      },
    ],
  },
  "business-process-automation": {
    slug: "business-process-automation",
    title: "Business Process Automation",
    division: "AI Automation & Cybersecurity",
    headline: "Sync Invoices, Spreadsheets, Payments & Operational Databases Automatically",
    description:
      "Eliminate manual spreadsheet re-entry and disconnected back-office steps with event-driven REST bridges, GST/tax PDF automation, and real-time database synchronization.",
    benefits: [
      "Instant automated GST/tax invoice PDFs after confirmed transactions",
      "Eliminate manual CSV uploads and cross-sheet transcription errors",
      "Scheduled management summaries without manual spreadsheet assembly",
      "Idempotent error handling with clean audit trails",
    ],
    deliverables: [
      "Back-office workflow audit & bridge specification",
      "Automated PDF invoice/receipt generation & webhook triggers",
      "Bi-directional Google Sheets / SQL / MongoDB synchronization",
      "Alerting & retry configuration",
    ],
    technologies: ["Next.js APIs", "n8n", "MongoDB", "PostgreSQL", "Google Sheets", "Razorpay"],
    faqs: [
      {
        question: "Which back-office tasks can Business Process Automation handle?",
        answer:
          "GST invoicing, Razorpay/Stripe payment reconciliation, client onboarding checklists, inventory alerts, and recurring operations summaries.",
      },
      {
        question: "Can it work alongside Google Sheets and Excel workflows?",
        answer:
          "Yes. Data syncs cleanly between structured Google Sheets rows and your central PostgreSQL or MongoDB database.",
      },
    ],
  },
  "penetration-testing": {
    slug: "penetration-testing",
    title: "Authorized Penetration Testing",
    division: "AI Automation & Cybersecurity",
    headline: "Scoped, Human-Led OWASP Security Testing Under Written Authorization",
    description:
      "Validate your web applications, APIs, authentication boundaries, and firewall configurations against realistic OWASP Top 10 attack paths—strictly under signed owner permission.",
    benefits: [
      "Identify chained business-logic, IDOR, and RBAC bypass vulnerabilities",
      "Zero false-positive fluff with clear, reproducible proof notes",
      "Controlled execution protecting staging or scheduled production windows",
      "Included post-fix verification re-testing",
    ],
    deliverables: [
      "Signed authorization & defined testing rules of engagement",
      "Manual OWASP Web & API Top 10 security verification",
      "Prioritized executive & developer remediation report",
      "Post-remediation verification re-test",
    ],
    technologies: ["OWASP WSTG", "API Top 10", "RBAC Testing", "Rate-Limit Verification", "Next.js"],
    faqs: [
      {
        question: "What permission is needed before Authorized Penetration Testing?",
        answer:
          "A signed written authorization agreement from the asset owner specifying exact URLs, test accounts, and approved testing windows is strictly mandatory.",
      },
      {
        question: "Do you provide remediation verification after fixes are pushed?",
        answer:
          "Yes. Once your engineering team applies patches, we re-test the affected endpoints to confirm resolution.",
      },
    ],
  },
  "website-security-hardening": {
    slug: "website-security-hardening",
    title: "Website Security Hardening",
    division: "AI Automation & Cybersecurity",
    headline: "Engineering-Level Application Hardening for Next.js, Node & APIs",
    description:
      "Lock down existing websites and SaaS applications with schema input validation, route rate limiting, strict Content Security Policy headers, RBAC enforcement, and secret-safe bundles.",
    benefits: [
      "Stop unthrottled brute-force and form spam across API endpoints",
      "Prevent XSS, injection, and cross-user IDOR leaks with server-side guards",
      "Enforce strict CSP, HSTS, X-Frame-Options, and Referrer-Policy headers",
      "Harden webhook signatures (Razorpay/Stripe) and environment boundaries",
    ],
    deliverables: [
      "API input validation & rate-limiting implementation",
      "Next.js security headers & cookie flag hardening",
      "Server-side session & RBAC ownership enforcement",
      "Zero-regression build & QA verification",
    ],
    technologies: ["Next.js", "TypeScript", "CSP & Security Headers", "Rate Limiting", "OWASP"],
    faqs: [
      {
        question: "Can you harden our existing live Next.js site without a rebuild?",
        answer:
          "Yes. We harden middleware, headers, auth checks, and API routes directly inside your existing codebase cleanly.",
      },
      {
        question: "How fast can hardening fixes be deployed?",
        answer:
          "Most website security hardening engagements ship within 3 to 7 business days.",
      },
    ],
  },
  cybersecurity: {
    slug: "cybersecurity",
    title: "Authorized Cybersecurity Audits & Penetration Testing",
    division: "AI Automation & Cybersecurity",
    headline: "Identify Vulnerabilities & Harden Your Web Applications Responsibly",
    description:
      "We conduct pre-authorized security audits, OWASP vulnerability assessments, and remediation engineering for business websites and web applications—strictly under signed scope authorization.",
    benefits: [
      "Clear remediation roadmap prioritized by practical risk severity",
      "Review of authentication, session handling, input validation, and headers",
      "Protection against common OWASP injection, XSS, and IDOR flaws",
      "Direct developer support to patch identified weaknesses",
    ],
    deliverables: [
      "Pre-engagement authorization agreement & scope definition",
      "Vulnerability assessment & reproduction notes",
      "Actionable security remediation report",
      "Post-fix verification re-test",
    ],
    technologies: ["OWASP Testing Guide", "HTTP Security Headers", "Auth & RBAC Audit", "TLS/CSP"],
    faqs: [
      {
        question: "What authorization is required before a security audit?",
        answer:
          "We require written authorization from the legal system owner or authorized administrator specifying the exact domains or assets in scope before performing any security testing.",
      },
      {
        question: "Can you fix the security issues found in the audit?",
        answer:
          "Yes. Alongside the findings report, our engineering team can implement patches for authentication, input validation, rate limiting, and security headers.",
      },
    ],
  },
};

export interface IndustrySpec {
  slug: string;
  name: string;
  tagline: string;
  problems: string[];
  solutions: string[];
  recommendedServices: { label: string; href: string }[];
}

export const INDUSTRIES_DATA: IndustrySpec[] = [
  {
    slug: "hospitality",
    name: "Hotels & Hospitality",
    tagline: "Direct booking websites, local map visibility, and instant guest enquiry handling.",
    problems: [
      "Heavy commission fees paid to third-party OTAs on repeat and local bookings",
      "Outdated mobile websites where guests cannot view rooms or enquire quickly",
      "Missed WhatsApp and phone inquiries during peak check-in hours",
    ],
    solutions: [
      "Fast Next.js hotel websites with structured room showcases and direct booking CTAs",
      "Google Business Profile optimization for local travel searches",
      "Automated WhatsApp booking confirmations and instant enquiry follow-ups",
    ],
    recommendedServices: [
      { label: "Hotel & Web Development", href: "/services/web-development" },
      { label: "Google Business Profile", href: "/services/google-business-profile" },
      { label: "WhatsApp Automation", href: "/services/whatsapp-automation" },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare & Clinics",
    tagline: "Trust-first clinic websites, appointment enquiry flows, and local patient discovery.",
    problems: [
      "Patients unable to find clinic timings, specialties, or directions on Google Maps",
      "Manual appointment booking friction over busy phone lines",
      "Lack of clear, accessible mobile information for treatments and doctors",
    ],
    solutions: [
      "Clean, accessible clinic websites with doctor profiles and appointment forms",
      "Local SEO and Google Business Profile structuring for nearby search intent",
      "Automated WhatsApp appointment reminders and privacy-conscious data handling",
    ],
    recommendedServices: [
      { label: "Website Development", href: "/services/web-development" },
      { label: "Local SEO & GBP", href: "/services/google-business-profile" },
      { label: "AI WhatsApp Automation", href: "/services/whatsapp-automation" },
    ],
  },
  {
    slug: "education",
    name: "Education & Institutes",
    tagline: "Admission lead funnels, course portals, and automated student counselling follow-ups.",
    problems: [
      "High ad spend with unorganized student inquiry tracking in spreadsheets",
      "Slow response times causing prospective students to enroll elsewhere",
      "Course details buried inside unindexed PDFs instead of search-friendly pages",
    ],
    solutions: [
      "Conversion-focused admission landing pages and Meta/Google lead campaigns",
      "n8n + WhatsApp automation sending brochures and counselling slots immediately",
      "Custom student/admin dashboards for tracking admissions cleanly",
    ],
    recommendedServices: [
      { label: "Performance Marketing", href: "/services/digital-marketing" },
      { label: "n8n Automation", href: "/services/ai-automation" },
      { label: "Custom Portals", href: "/services/custom-software-development" },
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce & Retail",
    tagline: "High-speed storefronts, Razorpay/Stripe checkout, and performance ad funnels.",
    problems: [
      "Slow, bloated template stores causing high mobile cart abandonment",
      "Disconnected inventory, invoicing, and WhatsApp order status updates",
      "Poor conversion attribution across Meta and Google Shopping campaigns",
    ],
    solutions: [
      "Custom Next.js e-commerce storefronts with fast product search and clean checkout",
      "Server-verified Razorpay & Stripe integration + automated order receipts",
      "GA4 + Meta CAPI event tracking for accurate ad optimization",
    ],
    recommendedServices: [
      { label: "E-commerce Development", href: "/services/ecommerce-development" },
      { label: "Performance Ads", href: "/services/digital-marketing" },
      { label: "Business Micro-Apps", href: "/apps" },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "Property showcase microsites, qualified buyer capture, and instant site-visit scheduling.",
    problems: [
      "Low-intent inquiries from generic ad forms without budget or location filtering",
      "Delayed broker callbacks losing high-ticket residential or commercial buyers",
      "Lack of structured project pages with floor plans and location highlights",
    ],
    solutions: [
      "Dedicated project landing pages with budget/configuration qualification",
      "Instant WhatsApp & CRM routing to assigned sales advisors",
      "Targeted Google Search & Meta lead campaigns for regional buyers",
    ],
    recommendedServices: [
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "WhatsApp Automation", href: "/services/whatsapp-automation" },
      { label: "Website Development", href: "/services/web-development" },
    ],
  },
  {
    slug: "startups",
    name: "Startups & SaaS",
    tagline: "Rapid MVP engineering, scalable SaaS architecture, and early traction growth.",
    problems: [
      "Long agency timelines delaying MVP launch and customer validation",
      "Fragile prototypes requiring full rewrites before onboarding paying users",
      "Need for unified auth, billing, dashboards, and SEO landing pages",
    ],
    solutions: [
      "Production-ready Next.js + TypeScript SaaS MVPs with auth & Razorpay/Stripe",
      "Clean API design and isolated multi-tenant database schemas",
      "Technical SEO & launch funnel setup from day one",
    ],
    recommendedServices: [
      { label: "SaaS & Custom Software", href: "/services/custom-software-development" },
      { label: "Next.js Development", href: "/services/nextjs-web-development" },
      { label: "Security Audits", href: "/services/cybersecurity" },
    ],
  },
  {
    slug: "smb",
    name: "Small & Medium Businesses",
    tagline: "Practical websites, local search visibility, and affordable automation tools.",
    problems: [
      "Overpriced enterprise retainers or unreliable freelancers leaving broken sites",
      "Manual invoicing, follow-ups, and scattered customer records",
      "Invisibility on Google Search & Maps in local city markets",
    ],
    solutions: [
      "Right-sized business websites, GST invoicing tools, and digital visiting cards",
      "Local SEO setup and practical WhatsApp lead workflows",
      "Transparent milestone pricing with clear deliverables",
    ],
    recommendedServices: [
      { label: "Business Websites", href: "/services/web-development" },
      { label: "Apps Marketplace", href: "/apps" },
      { label: "Local SEO", href: "/services/google-business-profile" },
    ],
  },
];

export interface PricingTier {
  id: string;
  name: string;
  category: string;
  startingInr: number;
  startingUsd: number;
  billingNote: string;
  timeline: string;
  scopeSummary: string;
  included: string[];
  excluded: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "business-website",
    name: "Custom Business Website",
    category: "Web & Brand Presence",
    startingInr: 25000,
    startingUsd: 499,
    billingNote: "Starting price (milestone-based)",
    timeline: "2 – 3 Weeks",
    scopeSummary:
      "Fast, mobile-first Next.js business website engineered for credibility, SEO foundations, and enquiry conversion.",
    included: [
      "Custom responsive UI (up to 6 core pages)",
      "Technical SEO metadata, sitemap & JSON-LD schema",
      "Validated enquiry form + WhatsApp lead integration",
      "Core Web Vitals optimization & deployment setup",
    ],
    excluded: [
      "Custom domain registration & third-party hosting bills",
      "Paid stock licenses or custom video production",
      "Complex ERP/multi-tenant backend modules",
    ],
  },
  {
    id: "web-app-ecommerce",
    name: "Web App / E-commerce / Booking Portal",
    category: "Full-Stack Engineering",
    startingInr: 65000,
    startingUsd: 1200,
    billingNote: "Starting price (scoped by modules)",
    timeline: "4 – 7 Weeks",
    scopeSummary:
      "Full-stack Next.js application with database, user authentication, admin dashboard, and server-verified Razorpay/Stripe payments.",
    included: [
      "Custom database schema & authenticated user roles",
      "Admin dashboard for catalog, bookings, or orders",
      "Razorpay / Stripe server-side payment verification",
      "30 days post-launch technical support",
    ],
    excluded: [
      "Ongoing cloud database / hosting usage charges",
      "Payment gateway transaction fees",
      "Third-party SMS/WhatsApp API message credits",
    ],
  },
  {
    id: "growth-automation",
    name: "Digital Growth + AI Automation Retainer",
    category: "Marketing & Automation",
    startingInr: 30000,
    startingUsd: 600,
    billingNote: "Monthly management starting price",
    timeline: "Setup in 5 – 7 Days",
    scopeSummary:
      "Ongoing SEO, Google/Meta campaign management, and n8n WhatsApp lead-follow-up workflows.",
    included: [
      "Campaign setup, GA4 & conversion tracking",
      "n8n automated lead routing & WhatsApp acknowledgements",
      "On-page SEO & monthly performance reporting",
      "Dedicated creative & landing page refinements",
    ],
    excluded: [
      "Ad spend budget (paid directly to Google/Meta)",
      "External AI token or WhatsApp API conversation charges",
    ],
  },
];

export interface CountryLandingConfig {
  slug: string;
  countryName: string;
  currencyLabel: string;
  headline: string;
  subheadline: string;
  localContext: string;
  timezoneNote: string;
  featuredServices: string[];
  faqs: { question: string; answer: string }[];
}

export const COUNTRY_PAGES_DATA: Record<string, CountryLandingConfig> = {
  india: {
    slug: "india",
    countryName: "India",
    currencyLabel: "INR (₹)",
    headline: "Website Development, Digital Marketing & AI Automation Across India",
    subheadline:
      "Based in Ranchi & Bokaro, Jharkhand — serving startups, hotels, clinics, and enterprises across Delhi NCR, Mumbai, Bengaluru, and pan-India.",
    localContext:
      "Indian businesses require mobile-first Next.js websites, Razorpay UPI/card payment flows, GST-ready billing utilities, Google Business Profile local ranking, and instant WhatsApp lead automation.",
    timezoneNote: "IST (UTC+05:30) — Direct phone, WhatsApp, and video consultations.",
    featuredServices: ["web-development", "seo", "whatsapp-automation", "ecommerce-development"],
    faqs: [
      {
        question: "Do you work with businesses outside Jharkhand?",
        answer:
          "Yes. While Ataur Agency operates from Ranchi and Bokaro in Jharkhand, we partner with clients across Delhi NCR, Noida, Mumbai, Bengaluru, Patna, and all major Indian cities.",
      },
      {
        question: "Do your e-commerce and web apps support UPI and Razorpay?",
        answer:
          "Yes. We implement server-verified Razorpay checkouts supporting UPI, cards, netbanking, and GST-ready invoice workflows.",
      },
    ],
  },
  usa: {
    slug: "usa",
    countryName: "United States",
    currencyLabel: "USD ($)",
    headline: "Remote Next.js Engineering, AI Automation & Growth Systems for US Businesses",
    subheadline:
      "High-performance web applications, custom SaaS MVPs, and n8n workflow automation delivered with clear milestone communication for US startups and SMBs.",
    localContext:
      "US startups and service businesses benefit from fast React/Next.js architecture, clean Stripe/webhook integrations, WCAG-conscious responsive UI, and automated CRM lead pipelines without agency bloat.",
    timezoneNote: "Scheduled overlap windows with EST / PST teams + async milestone updates.",
    featuredServices: ["custom-software-development", "web-development", "ai-automation", "seo"],
    faqs: [
      {
        question: "Does Ataur Agency provide international services for US clients?",
        answer:
          "Yes. We work remotely with US startups and businesses on fixed-scope milestones, delivering production Next.js apps, custom SaaS builds, and n8n automations billed transparently in USD.",
      },
      {
        question: "How do you handle communication across US time zones?",
        answer:
          "We schedule overlapping consultation calls during US morning/evening windows and provide structured written progress updates and staging links throughout every build.",
      },
    ],
  },
  uk: {
    slug: "uk",
    countryName: "United Kingdom",
    currencyLabel: "USD / GBP",
    headline: "Custom Web Development, SEO & AI Workflow Automation for UK Brands",
    subheadline:
      "Clean, privacy-conscious Next.js websites, booking platforms, and automated lead systems built for businesses across London and the UK.",
    localContext:
      "UK organizations prioritize fast page loads, GDPR-conscious form consent, clear service copy, and reliable technical SEO for competitive local and national search.",
    timezoneNote: "Smooth 4.5-hour overlap with GMT/BST business hours.",
    featuredServices: ["web-development", "seo", "digital-marketing", "cybersecurity"],
    faqs: [
      {
        question: "Are your websites built with privacy consent and clean security practices?",
        answer:
          "Yes. We implement explicit form consent, minimal data collection, input validation, and security headers across every web application.",
      },
      {
        question: "Can we hire Ataur Agency for a website redesign without losing existing SEO?",
        answer:
          "Yes. We audit existing URLs, preserve canonical structure or implement clean redirects, and upgrade page speed and structured data.",
      },
    ],
  },
  uae: {
    slug: "uae",
    countryName: "United Arab Emirates",
    currencyLabel: "USD ($)",
    headline: "Web Development, Hospitality Tech & Performance Marketing for UAE & Dubai",
    subheadline:
      "Modern bilingual-ready websites, real estate & hotel booking platforms, and WhatsApp lead automation tailored for fast-moving UAE businesses.",
    localContext:
      "Businesses in Dubai, Abu Dhabi, and across the UAE rely heavily on mobile-first UX, instant WhatsApp enquiries, high-impact visual presentation, and Google/Meta lead generation.",
    timezoneNote: "Close 1.5-hour alignment with Gulf Standard Time (GST) for real-time collaboration.",
    featuredServices: ["web-development", "whatsapp-automation", "digital-marketing", "custom-software-development"],
    faqs: [
      {
        question: "Do you build real estate and hospitality websites for Dubai and UAE clients?",
        answer:
          "Yes. We design fast property and hospitality platforms integrated with WhatsApp enquiry routing, multilingual support, and Meta/Google lead funnels.",
      },
      {
        question: "Can we collaborate directly on WhatsApp and Zoom?",
        answer:
          "Yes. With only a 1.5-hour time difference to UAE, our team is available for rapid WhatsApp updates and scheduled video reviews.",
      },
    ],
  },
  australia: {
    slug: "australia",
    countryName: "Australia",
    currencyLabel: "USD / AUD",
    headline: "Full-Stack Web Apps, Local SEO & AI Automation for Australian Businesses",
    subheadline:
      "Reliable Next.js engineering, e-commerce platforms, and automated booking/lead systems supporting businesses across Sydney, Melbourne, and Brisbane.",
    localContext:
      "Australian service providers, clinics, and SaaS founders value straightforward scope clarity, mobile responsiveness, Core Web Vitals speed, and clean CRM automation.",
    timezoneNote: "Comfortable daytime overlap with AEST/AEDT working hours.",
    featuredServices: ["web-development", "custom-software-development", "seo", "ai-automation"],
    faqs: [
      {
        question: "What types of projects do you deliver for Australian clients?",
        answer:
          "We deliver custom Next.js company websites, booking portals, e-commerce platforms, technical SEO upgrades, and n8n workflow automations.",
      },
      {
        question: "How are milestones and quotations structured?",
        answer:
          "Every project starts with a written scope, clear deliverables, timeline estimate, and milestone payment schedule before development begins.",
      },
    ],
  },
};

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "nextjs-vs-traditional-cms-business-websites",
    title: "Next.js vs Traditional Templates: Why Performance Shapes Conversion",
    excerpt:
      "How server-rendered Next.js architecture improves mobile load times, Core Web Vitals, and technical SEO for modern businesses.",
    category: "Web Engineering",
    publishedAt: "2026-11-15",
    readTime: "4 min read",
    sections: [
      {
        heading: "Why Page Speed Directly Impacts Enquiry Rates",
        body: "Most B2B and local service visitors open links on mobile connections. Heavy page-builder themes ship megabytes of unused scripts that delay interactivity and cause visitors to abandon forms before submitting.",
      },
      {
        heading: "Built-In Metadata, Semantic HTML & Security",
        body: "With Next.js App Router, canonical tags, Open Graph cards, dynamic sitemaps, and JSON-LD structured data are rendered cleanly on the server without fragile third-party SEO plugins.",
      },
    ],
  },
  {
    slug: "whatsapp-n8n-lead-automation-guide",
    title: "How n8n & WhatsApp Automation Eliminate Slow Lead Response",
    excerpt:
      "A practical blueprint for connecting website enquiry forms and ad leads directly to WhatsApp acknowledgements and CRM pipelines.",
    category: "AI Automation",
    publishedAt: "2026-12-01",
    readTime: "5 min read",
    sections: [
      {
        heading: "The Cost of Delayed Lead Follow-Up",
        body: "When a prospect submits a project enquiry or ad form, waiting hours for a manual reply reduces conversion likelihood. Automated webhooks ensure every prospect receives a polite, structured acknowledgement within seconds.",
      },
      {
        heading: "Designing Reliable n8n Workflows",
        body: "Using n8n, form submissions validate cleanly, log into your database or CRM, notify your sales team on WhatsApp or email, and trigger calendar or quotation follow-ups automatically.",
      },
    ],
  },
  {
    slug: "aeo-geo-structured-data-checklist",
    title: "AEO & GEO Checklist: Structuring Your Website for Search and AI Answers",
    excerpt:
      "Practical technical steps—canonical hygiene, JSON-LD @graph schemas, Answer-First FAQs, and llms.txt—for clear brand discoverability.",
    category: "SEO & AEO",
    publishedAt: "2026-12-10",
    readTime: "4 min read",
    sections: [
      {
        heading: "Consistent Brand Entities & @id Linking",
        body: "Search engines and AI systems rely on consistent organization facts across your schema markup, service descriptions, and contact information. Using a single configuration source prevents conflicting data.",
      },
      {
        heading: "Answer-First Copy Over Keyword Stuffing",
        body: "Clear headings paired with direct, accurate 1–3 sentence answers help both human readers and answer engines extract trustworthy facts without inflated marketing claims.",
      },
    ],
  },
];
