export type AutomationSceneId =
  | "whatsapp"
  | "n8n"
  | "ai-support"
  | "process-automation"
  | "security-audit"
  | "pentest"
  | "hardening"
  | "real-estate"
  | "healthcare"
  | "education"
  | "hospitality";

export interface BeforeAfterRow {
  area: string;
  beforeManual: string;
  afterAutomated: string;
}

export interface HowToStepSpec {
  name: string;
  text: string;
}

export interface AutomationShowcaseSpec {
  id: AutomationSceneId;
  kind: "service" | "industry";
  route: string;
  title: string;
  shortTitle: string;
  badge: string;
  shortCaption: string;
  /** Concise 40–60 word direct-answer summary for AEO / Google AI Mode */
  directAnswerSummary: string;
  whatsappButtonLabel: string;
  whatsappPrefill: string;
  platforms: string[];
  beforeAfter: BeforeAfterRow[];
  howToSteps: HowToStepSpec[];
  faqs: { question: string; answer: string }[];
}

export const DIVISION_03_AUTOMATION_SPECS: AutomationShowcaseSpec[] = [
  {
    id: "whatsapp",
    kind: "service",
    route: "/services/whatsapp-automation",
    title: "AI WhatsApp Automation",
    shortTitle: "WhatsApp Automation",
    badge: "WhatsApp Business API",
    shortCaption:
      "Turn incoming website & ad enquiries into instant WhatsApp replies, calendar bookings, and synced CRM records.",
    directAnswerSummary:
      "AI WhatsApp Automation connects official WhatsApp Business APIs with Google Calendar and your CRM so service businesses respond to website, Meta Ads, and Google Ads leads in under 10 seconds—collecting requirements, qualifying budgets, and booking consultations automatically 24/7.",
    whatsappButtonLabel: "Chat on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! I want to enquire about AI WhatsApp Automation for my business.",
    platforms: [
      "WhatsApp Business API",
      "Meta Cloud API",
      "n8n",
      "Google Calendar",
      "Next.js Webhooks",
      "CRM",
    ],
    beforeAfter: [
      {
        area: "First Lead Reply Time",
        beforeManual: "30 mins to several hours during busy periods",
        afterAutomated: "Under 10 seconds via automated WhatsApp acknowledgement",
      },
      {
        area: "Requirement Collection",
        beforeManual: "Repetitive back-and-forth phone calls or chat messages",
        afterAutomated: "Structured multi-step prompt capturing service, budget & city",
      },
      {
        area: "Calendar Scheduling",
        beforeManual: "Manual slot checking and rescheduling messages",
        afterAutomated: "Automated Google Calendar slot links with instant confirmations",
      },
      {
        area: "CRM Entry",
        beforeManual: "Copy-pasting phone numbers into spreadsheets nightly",
        afterAutomated: "Real-time webhook sync into CRM / Google Sheets",
      },
    ],
    howToSteps: [
      {
        name: "Capture Lead Signal",
        text: "Website forms, Meta Lead Ads, or Click-to-WhatsApp ads send a signed webhook payload immediately.",
      },
      {
        name: "Trigger Instant WhatsApp Flow",
        text: "n8n dispatches an approved WhatsApp Business API greeting asking for timeline and service scope.",
      },
      {
        name: "Book Calendar & Qualify",
        text: "Qualified prospects select an open consultation slot synced directly to Google Calendar.",
      },
      {
        name: "Sync CRM & Alert Sales",
        text: "Complete prospect context is written to your CRM and escalated to a human advisor.",
      },
    ],
    faqs: [
      {
        question: "How much does AI WhatsApp Automation setup cost?",
        answer:
          "Starter WhatsApp lead-capture flows typically begin around ₹18,000–₹35,000 INR ($350–$700 USD) depending on CRM branching and AI classification rules. Official Meta or Twilio messaging fees are billed separately by the provider.",
      },
      {
        question: "How long does it take to deploy WhatsApp Business Automation?",
        answer:
          "Standard webhook-to-WhatsApp and CRM workflows take 7 to 14 business days, alongside Meta Business verification timelines for template approvals.",
      },
      {
        question: "Can it integrate with our existing CRM and Google Calendar?",
        answer:
          "Yes. Using n8n and custom Next.js webhooks, we connect with HubSpot, Zoho, Google Sheets, PostgreSQL/MongoDB CRMs, and Google Calendar.",
      },
      {
        question: "Is business messaging compliant with WhatsApp policies?",
        answer:
          "Yes. We configure opt-in user triggers and approved template flows on the official WhatsApp Business Cloud API or Twilio rather than unofficial browser scrapers.",
      },
    ],
  },
  {
    id: "n8n",
    kind: "service",
    route: "/services/ai-automation",
    title: "n8n Workflow Automation",
    shortTitle: "n8n Workflows",
    badge: "n8n Node Pipelines",
    shortCaption:
      "Connect webhooks, AI agents, conditional switches, CRM databases, email, and spreadsheets into one automated pipeline.",
    directAnswerSummary:
      "n8n Workflow Automation orchestrates multi-step pipelines connecting webhooks, AI classification agents, conditional routers, CRMs, email, and Google Sheets. Built for growing teams seeking visual automation without per-task SaaS markup, it eliminates manual copy-pasting and keeps customer data synchronized reliably.",
    whatsappButtonLabel: "Chat on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! I would like to discuss n8n Workflow Automation for our operations.",
    platforms: ["n8n", "REST Webhooks", "AI Agents", "Next.js", "CRM", "Google Sheets"],
    beforeAfter: [
      {
        area: "Cross-App Data Sync",
        beforeManual: "Downloading CSVs and uploading manually between tools",
        afterAutomated: "Event-driven Webhook -> Switch -> CRM/Sheet updates in real time",
      },
      {
        area: "Lead Triage & Routing",
        beforeManual: "Inbox forwarding and missed regional assignments",
        afterAutomated: "AI classifier scores intent and routes by country or service tier",
      },
      {
        area: "Automation Licensing Overhead",
        beforeManual: "Rising per-task subscription charges at higher volume",
        afterAutomated: "Self-hosted or managed n8n nodes optimized for scale",
      },
      {
        area: "Failure Visibility",
        beforeManual: "Silent human omissions discovered days later",
        afterAutomated: "Retry queues and instant error notifications on Slack/Email",
      },
    ],
    howToSteps: [
      {
        name: "Audit Manual Bottlenecks",
        text: "We map every spreadsheet handoff, form webhook, and notification currently handled manually.",
      },
      {
        name: "Design Node Architecture",
        text: "Webhook triggers, Switch routers, and JavaScript transform nodes normalize incoming payloads.",
      },
      {
        name: "Integrate AI Agent & Apps",
        text: "AI nodes summarize or categorize enquiries before updating CRM, Email, and Google Sheets.",
      },
      {
        name: "Deploy With Retries & Alerts",
        text: "Error-handling branches log failed payloads and alert your engineering contact cleanly.",
      },
    ],
    faqs: [
      {
        question: "Why use n8n instead of Zapier for business automation?",
        answer:
          "n8n supports complex conditional branching, custom JavaScript nodes, loops, and self-hosting on your own cloud VPS—avoiding steep per-task overages as volume grows.",
      },
      {
        question: "What timeline is needed to build custom n8n pipelines?",
        answer:
          "Single-pipeline integrations typically launch in 5 to 10 business days, while multi-department CRM and invoicing orchestrations take 2 to 4 weeks.",
      },
      {
        question: "Can n8n connect to custom Next.js backends and Razorpay webhooks?",
        answer:
          "Yes. We build signed webhook endpoints in Next.js and verify Razorpay, Stripe, and form events directly inside n8n workflows.",
      },
      {
        question: "How is sensitive client data protected in n8n?",
        answer:
          "Credentials are encrypted inside n8n vaults, traffic runs over HTTPS/TLS, and self-hosted deployments keep payload logs on infrastructure you control.",
      },
    ],
  },
  {
    id: "ai-support",
    kind: "service",
    route: "/services/ai-n8n-lead-automation",
    title: "AI Customer Support & Lead Follow-ups",
    shortTitle: "AI Support & Triage",
    badge: "24/7 AI Triage",
    shortCaption:
      "Round-the-clock AI triage categorizing enquiries into Qualified or Booked pipelines with automated follow-ups.",
    directAnswerSummary:
      "AI Customer Support & Lead Follow-ups uses guarded AI triage workflows to answer FAQs 24/7, evaluate project readiness, and route leads into Qualified or Booked CRM stages. Designed for agencies, clinics, and B2B services, it prevents after-hours drop-offs without losing human escalation control.",
    whatsappButtonLabel: "Chat on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! I am interested in AI Customer Support & Lead Follow-up Automation.",
    platforms: ["AI Agents", "WhatsApp Business API", "n8n", "Google Calendar", "CRM", "Next.js"],
    beforeAfter: [
      {
        area: "After-Hours Enquiry Handling",
        beforeManual: "Unanswered enquiries overnight or on weekends",
        afterAutomated: "24/7 AI assistant answers FAQs and collects brief context instantly",
      },
      {
        area: "Sales Team Focus",
        beforeManual: "Staff answering repetitive pricing & timing questions",
        afterAutomated: "AI pre-qualifies intent into Qualified vs Booked buckets",
      },
      {
        area: "Follow-up Consistency",
        beforeManual: "Forgotten Day-2 and Day-5 prospect reminders",
        afterAutomated: "Timed opt-in follow-ups pause automatically once booked",
      },
      {
        area: "Human Handoff",
        beforeManual: "Customers forced to repeat details from scratch",
        afterAutomated: "Full structured conversation summary passed straight to advisor",
      },
    ],
    howToSteps: [
      {
        name: "Define Knowledge Boundaries",
        text: "We curate verified FAQs, pricing ranges, and escalation triggers so AI never invents promises.",
      },
      {
        name: "Ingest Inbound Enquiries",
        text: "Web chat, forms, and WhatsApp enquiries flow into one centralized triage queue.",
      },
      {
        name: "Classify Into Qualified or Booked",
        text: "Leads matching scope criteria receive calendar links while complex briefs escalate immediately.",
      },
      {
        name: "Trigger Timed Follow-Ups",
        text: "Scheduled reminders nurture unbooked enquiries respectfully until they book or opt out.",
      },
    ],
    faqs: [
      {
        question: "Does AI Customer Support replace human staff completely?",
        answer:
          "No. AI handles initial triage, repetitive FAQs, and scheduling while routing nuanced or high-value enquiries cleanly to your team with full context.",
      },
      {
        question: "How do you stop AI from hallucinating prices or guarantees?",
        answer:
          "We pair strict system prompts with structured FAQ retrieval and confidence thresholds that hand over to human agents whenever an edge case appears.",
      },
      {
        question: "What CRM platforms are supported?",
        answer:
          "We integrate with HubSpot, Zoho CRM, Pipedrive, Google Sheets, and custom MongoDB/PostgreSQL dashboards.",
      },
      {
        question: "How are AI API token costs billed?",
        answer:
          "You retain your own OpenAI/Gemini API key or billed usage tier so ongoing token costs remain transparent and direct.",
      },
    ],
  },
  {
    id: "process-automation",
    kind: "service",
    route: "/services/business-process-automation",
    title: "Business Process Automation",
    shortTitle: "Process Automation",
    badge: "Operations & Billing Sync",
    shortCaption:
      "Sync PDF invoices, spreadsheets, inventory records, and databases automatically via unified API bridges.",
    directAnswerSummary:
      "Business Process Automation bridges disconnected invoices, spreadsheets, payment gateways, and operational databases using custom Next.js APIs and n8n workflows. Ideal for SMEs and multi-branch teams, it replaces manual reconciliation and repetitive back-office tasks with reliable automated execution.",
    whatsappButtonLabel: "Chat on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! I want to automate internal invoicing, sheets, and database workflows.",
    platforms: ["Next.js APIs", "n8n", "MongoDB / PostgreSQL", "Google Sheets", "Razorpay", "CRM"],
    beforeAfter: [
      {
        area: "Invoice & Receipt Creation",
        beforeManual: "Editing documents manually and emailing PDFs one by one",
        afterAutomated: "Instant GST/tax PDF generation upon confirmed order or payment",
      },
      {
        area: "Spreadsheet & DB Reconciliation",
        beforeManual: "Weekly manual checks for mismatched entries",
        afterAutomated: "Bi-directional validation & timestamped ledger syncing",
      },
      {
        area: "Management Reporting",
        beforeManual: "Hours spent compiling multi-tab weekly summaries",
        afterAutomated: "Automated scheduled summaries pushed to email or dashboard",
      },
      {
        area: "Human Transcription Errors",
        beforeManual: "Typo risks across amounts, GST numbers, and customer IDs",
        afterAutomated: "Schema-validated payloads moving end-to-end cleanly",
      },
    ],
    howToSteps: [
      {
        name: "Map Operational Workflows",
        text: "Identify manual billing, approval, and spreadsheet steps slowing daily execution.",
      },
      {
        name: "Build Validated Data Bridges",
        text: "Create secure REST webhooks connecting accounting, Razorpay/Stripe, and databases.",
      },
      {
        name: "Automate Documents & Notifications",
        text: "Trigger PDF generation, receipts, and internal team alerts upon state changes.",
      },
      {
        name: "Monitor With Audit Logs",
        text: "Every automated run writes status logs for easy finance and ops verification.",
      },
    ],
    faqs: [
      {
        question: "What internal processes benefit most from automation?",
        answer:
          "Client onboarding, GST invoice generation, payment webhook reconciliation, attendance/fee reminders, and weekly operations digests deliver immediate time savings.",
      },
      {
        question: "How much does Business Process Automation typically cost?",
        answer:
          "Focused workflow bridges start around ₹25,000 INR ($500 USD), scaling with the number of external APIs, custom dashboards, and role-based permissions.",
      },
      {
        question: "Can it work alongside Google Workspace and Microsoft Excel sheets?",
        answer:
          "Yes. We sync clean structured rows to Google Sheets, SharePoint/Excel exports, and SQL/MongoDB databases simultaneously.",
      },
      {
        question: "What happens if a third-party API temporarily goes down?",
        answer:
          "Workflows implement idempotent keys, exponential retries, and dead-letter alerts so no record is duplicated or silently dropped.",
      },
    ],
  },
  {
    id: "security-audit",
    kind: "service",
    route: "/services/cybersecurity",
    title: "Authorized Website Security Audits",
    shortTitle: "Security Audits",
    badge: "Pre-Authorized Review",
    shortCaption:
      "Authorized source-code, HTTP header, authentication, and configuration audits identifying real exposure cleanly.",
    directAnswerSummary:
      "Authorized Website Security Audits evaluate web applications, APIs, HTTP security headers, and authentication controls strictly under written owner authorization. Designed for SaaS startups, e-commerce sites, and business portals, our reviews uncover misconfigurations and deliver developer-ready remediation checklists.",
    whatsappButtonLabel: "Chat on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! We want to schedule an Authorized Website Security Audit.",
    platforms: ["OWASP", "Next.js", "CSP & Security Headers", "RBAC Auth", "API Validation"],
    beforeAfter: [
      {
        area: "Security Visibility",
        beforeManual: "Unverified default settings and unknown header or CORS gaps",
        afterAutomated: "Systematic checkpoint inspection with severity classification",
      },
      {
        area: "Auth & Session Hygiene",
        beforeManual: "Ad-hoc cookie flags or missing role isolation checks",
        afterAutomated: "Audited HttpOnly, SameSite, CSRF & RBAC boundary coverage",
      },
      {
        area: "Developer Remediation",
        beforeManual: "Vague generic scanner PDFs with false positives",
        afterAutomated: "Verified findings mapped to exact file paths and code fixes",
      },
      {
        area: "Compliance Readiness",
        beforeManual: "Scrambling before partner or payment-gateway reviews",
        afterAutomated: "Documented audit trail, scope authorization, and re-test notes",
      },
    ],
    howToSteps: [
      {
        name: "Sign Written Authorization",
        text: "Legal asset owners sign our Cybersecurity Engagement Agreement defining exact domains in scope.",
      },
      {
        name: "Inspect Headers, Auth & Endpoints",
        text: "We review CSP, HSTS, CORS, authentication guards, and input validation flows.",
      },
      {
        name: "Prioritize Verified Risks",
        text: "Each confirmed issue is documented with clear reproduction notes and business impact.",
      },
      {
        name: "Remediate & Re-Verify",
        text: "We guide or implement patches and verify resolved configurations cleanly.",
      },
    ],
    faqs: [
      {
        question: "Do you require written permission before testing a website?",
        answer:
          "Always. We never test or probe any domain, API, or infrastructure without signed authorization from the verified owner or authorized administrator.",
      },
      {
        question: "What does an Authorized Website Security Audit include?",
        answer:
          "It reviews authentication/RBAC access controls, input/upload validation, HTTP security headers (CSP/HSTS/Frame-Options), dependency exposure, and payment webhook verification.",
      },
      {
        question: "How long does an audit take?",
        answer:
          "Typical web application audits complete within 5 to 10 business days depending on endpoint count and codebase size.",
      },
      {
        question: "Will automated scans crash our production site?",
        answer:
          "No. Audits use controlled, non-destructive verification methods agreed inside your maintenance window or staging environment.",
      },
    ],
  },
  {
    id: "pentest",
    kind: "service",
    route: "/services/penetration-testing",
    title: "Authorized Penetration Testing",
    shortTitle: "Penetration Testing",
    badge: "Scoped OWASP Testing",
    shortCaption:
      "Controlled, authorized OWASP security testing evaluating firewall rules, auth bypass risks, and API resilience.",
    directAnswerSummary:
      "Authorized Penetration Testing performs controlled, human-led OWASP Top 10 security testing on scoped web applications and APIs with explicit owner consent. It validates whether authentication, authorization, and business logic controls hold up against realistic attack paths—providing actionable proof and fix verification.",
    whatsappButtonLabel: "Chat on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! We want to discuss scoped Authorized Penetration Testing.",
    platforms: ["OWASP Top 10", "API Security", "RBAC Isolation", "Rate Limiting", "Next.js"],
    beforeAfter: [
      {
        area: "Vulnerability Discovery",
        beforeManual: "Automated tools missing chained IDOR or business-logic flaws",
        afterAutomated: "Manual OWASP verification catching privilege & logic gaps",
      },
      {
        area: "API Endpoint Resilience",
        beforeManual: "Untested endpoints exposed to parameter tampering",
        afterAutomated: "Scoped boundary validation across user roles and webhooks",
      },
      {
        area: "Noise Filtering",
        beforeManual: "Hundreds of irrelevant informational scanner warnings",
        afterAutomated: "Zero fluff—only reproducible, prioritized risk findings",
      },
      {
        area: "Post-Fix Confidence",
        beforeManual: "Assuming a patch worked without validation",
        afterAutomated: "Dedicated confirmation re-test included after fixes",
      },
    ],
    howToSteps: [
      {
        name: "Define Scope & Rules of Engagement",
        text: "Agree on target URLs, test accounts, testing hours, and signed written permission.",
      },
      {
        name: "Map Attack Surface & Auth Roles",
        text: "Enumerate public routes, authenticated APIs, payment flows, and admin panels.",
      },
      {
        name: "Execute Controlled OWASP Probes",
        text: "Safely test for IDOR, XSS, CSRF, injection, session fixation, and rate-limit bypass.",
      },
      {
        name: "Deliver Executive & Dev Report",
        text: "Provide reproduction steps, severity ratings, remediation guidance, and a re-test.",
      },
    ],
    faqs: [
      {
        question: "What standards guide your penetration testing?",
        answer:
          "Tests follow the OWASP Web Security Testing Guide (WSTG) and OWASP API Security Top 10 methodologies within strict written scope limits.",
      },
      {
        question: "Should testing run on staging or production?",
        answer:
          "Staging environments mirroring production are preferred whenever possible so security tests never disrupt live customer traffic.",
      },
      {
        question: "Is Denial-of-Service (DoS) testing included?",
        answer:
          "No destructive load or DoS attacks are performed; rate-limit checks verify configuration headers and lightweight burst thresholds safely.",
      },
      {
        question: "What happens after vulnerabilities are discovered?",
        answer:
          "We walk your developers through every finding and perform a post-patch verification re-test.",
      },
    ],
  },
  {
    id: "hardening",
    kind: "service",
    route: "/services/website-security-hardening",
    title: "Website Security Hardening",
    shortTitle: "Security Hardening",
    badge: "Defense-in-Depth Fixes",
    shortCaption:
      "Lock down Next.js & Node apps with input validation, rate limiting, strict CSP headers, and RBAC isolation.",
    directAnswerSummary:
      "Website Security Hardening strengthens existing Next.js, React, Node.js, and MongoDB/SQL applications by engineering input validation, API rate limiting, strict Content Security Policy headers, and session isolation. Built for production businesses needing hands-on fixes rather than just reports, it reduces common OWASP risk exposure quickly.",
    whatsappButtonLabel: "Chat on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! We need Website Security Hardening for our web application.",
    platforms: ["Next.js", "Security Headers", "Rate Limiting", "Input Validation", "OWASP"],
    beforeAfter: [
      {
        area: "Request Abuse & Brute Force",
        beforeManual: "Unthrottled login, OTP, and form API endpoints",
        afterAutomated: "Layered rate limiting and honeypot/validation enforcement",
      },
      {
        area: "XSS & Script Injection Defense",
        beforeManual: "Permissive headers and unescaped user-supplied payloads",
        afterAutomated: "Strict CSP, output escaping, and Zod/schema input checks",
      },
      {
        area: "Multi-Tenant Data Isolation",
        beforeManual: "Client-side filtering or trusting user-sent IDs",
        afterAutomated: "Server-side session RBAC ownership verified on every query",
      },
      {
        area: "Secrets & Bundle Hygiene",
        beforeManual: "Risk of server keys leaking into client bundles or logs",
        afterAutomated: "Strict server-only env boundaries and sanitized error responses",
      },
    ],
    howToSteps: [
      {
        name: "Review Existing Stack & Threats",
        text: "Assess API routes, Next.js middleware, auth tokens, and file upload handlers.",
      },
      {
        name: "Implement Input & Rate Guards",
        text: "Apply strict schema validation, request throttling, and sanitized DB queries.",
      },
      {
        name: "Configure Browser Security Headers",
        text: "Lock down CSP, X-Frame-Options, Referrer-Policy, Permissions-Policy, and HSTS.",
      },
      {
        name: "Verify Build & Regression Suite",
        text: "Test login, checkout, and admin flows to confirm hardening causes zero regressions.",
      },
    ],
    faqs: [
      {
        question: "Can you harden an already-live Next.js or Node.js website?",
        answer:
          "Yes. We work directly in your existing repository, hardening API routes, headers, and authentication without rebuilding your UI.",
      },
      {
        question: "How long does website hardening take?",
        answer:
          "Most hardening engagements ship within 3 to 7 business days including staging validation and production rollout.",
      },
      {
        question: "Will hardening slow down website page speed?",
        answer:
          "No. Security headers, schema checks, and edge/route rate limits add negligible overhead and maintain fast Core Web Vitals.",
      },
      {
        question: "Do you handle Razorpay or Stripe webhook signature security?",
        answer:
          "Yes. We enforce timing-safe HMAC-SHA256 signature verification, idempotent order locking, and zero secret exposure in client bundles.",
      },
    ],
  },
];

export const INDUSTRY_AUTOMATION_SPECS: AutomationShowcaseSpec[] = [
  {
    id: "real-estate",
    kind: "industry",
    route: "/industries/real-estate",
    title: "Real Estate AI Automation",
    shortTitle: "Real Estate",
    badge: "Builders & Brokers",
    shortCaption:
      "Instant Meta/Google lead replies, site-visit booking, and automated follow-ups for builders & brokers.",
    directAnswerSummary:
      "Real Estate AI Automation captures Meta and Google Ads buyer inquiries, sends project brochures via WhatsApp within seconds, qualifies budget and configuration preferences, and books site visits directly onto your sales advisor's calendar—helping builders and brokers convert high-intent property leads faster.",
    whatsappButtonLabel: "Get Real Estate Demo on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! Please share the Real Estate AI Automation demo for builders & brokers.",
    platforms: ["Meta Ads", "Google Ads", "WhatsApp Business API", "n8n", "Google Calendar", "CRM"],
    beforeAfter: [
      {
        area: "Meta/Google Ad Lead Response",
        beforeManual: "Brokers calling hours later after buyers lose interest",
        afterAutomated: "Instant WhatsApp brochure + floor plan PDF in <10 seconds",
      },
      {
        area: "Budget & BHK Qualification",
        beforeManual: "Sales reps repeating budget & location questions per call",
        afterAutomated: "Automated WhatsApp quick-replies capture budget, BHK & loan need",
      },
      {
        area: "Site-Visit Scheduling",
        beforeManual: "Missed weekend visits due to unconfirmed phone tags",
        afterAutomated: "Synced Google Calendar pin + Day-before WhatsApp reminder",
      },
      {
        area: "Broker CRM Updates",
        beforeManual: "Leads trapped inside personal WhatsApp chats",
        afterAutomated: "Every buyer enquiry logged automatically into central team CRM",
      },
    ],
    howToSteps: [
      {
        name: "Sync Property Ad Forms",
        text: "Meta Lead Ads, Google Search landing pages, and portal webhooks feed straight into n8n.",
      },
      {
        name: "Deliver WhatsApp Brochure",
        text: "Buyers immediately receive project highlights, location map, and configuration options.",
      },
      {
        name: "Book Site Visit Pin",
        text: "Qualified prospects lock a preferred weekend or weekday site-visit slot automatically.",
      },
      {
        name: "Notify Assigned Advisor",
        text: "Sales team receives qualified lead notes cleanly before picking up the call.",
      },
    ],
    faqs: [
      {
        question: "Can it automatically send property brochures and location maps on WhatsApp?",
        answer:
          "Yes. As soon as a buyer submits a Meta Ad or landing page enquiry, the workflow sends your approved project PDF, price sheet link, and site location.",
      },
      {
        question: "How much does Real Estate AI Automation cost?",
        answer:
          "Packages start around ₹25,000 INR ($500 USD) depending on number of property projects, broker routing rules, and CRM integration.",
      },
      {
        question: "Can leads be distributed round-robin among multiple brokers?",
        answer:
          "Yes. n8n routing switches assign incoming buyer leads evenly or by budget tier across your sales advisors.",
      },
      {
        question: "Does it work with Meta Lead Forms and 99acres/MagicBricks webhooks?",
        answer:
          "Yes, via official Meta webhooks, email parsers, or API bridges provided by your listing portals.",
      },
    ],
  },
  {
    id: "healthcare",
    kind: "industry",
    route: "/industries/healthcare",
    title: "Clinic / Healthcare AI Automation",
    shortTitle: "Clinic & Healthcare",
    badge: "Clinics & Hospitals",
    shortCaption:
      "Zero missed appointments—automated booking, doctor slot syncing, and WhatsApp reminders.",
    directAnswerSummary:
      "Clinic and Healthcare AI Automation streamlines patient appointment requests, syncs doctor consultation slots with Google Calendar, sends automated WhatsApp booking confirmations and pre-visit reminders, and organizes queue intake—reducing reception phone congestion while keeping patient intake privacy-conscious.",
    whatsappButtonLabel: "Get Clinic Demo on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! Please share the Clinic / Healthcare AI Automation demo.",
    platforms: ["WhatsApp Business API", "Google Calendar", "n8n", "Next.js", "CRM"],
    beforeAfter: [
      {
        area: "Patient Appointment Booking",
        beforeManual: "Busy reception lines causing missed new-patient calls",
        afterAutomated: "24/7 automated doctor slot selection via web & WhatsApp",
      },
      {
        area: "No-Show Reduction",
        beforeManual: "Patients forgetting scheduled consultation dates",
        afterAutomated: "Automated 24-hr & 2-hr WhatsApp visit reminders",
      },
      {
        area: "Clinic Timing & Fee FAQs",
        beforeManual: "Staff repeating OPD timings and directions dozens of times daily",
        afterAutomated: "Instant OPD schedule, doctor specialty & Google Maps link replies",
      },
      {
        area: "Queue & Token Clarity",
        beforeManual: "Paper registers and unclear waiting room expectations",
        afterAutomated: "Digital slot confirmations and clean reception dashboard intake",
      },
    ],
    howToSteps: [
      {
        name: "Select Doctor & Specialty",
        text: "Patients choose specialty and preferred consultation window via website or WhatsApp.",
      },
      {
        name: "Sync Doctor Availability",
        text: "Workflow checks live Google Calendar or clinic slot rules to prevent double booking.",
      },
      {
        name: "Send Confirmation & Map Pin",
        text: "Instant WhatsApp confirmation shares token time, preparation notes, and clinic directions.",
      },
      {
        name: "Trigger Pre-Visit Reminder",
        text: "Automated reminders let patients confirm or reschedule with one tap.",
      },
    ],
    faqs: [
      {
        question: "Does this automation provide medical advice or diagnosis?",
        answer:
          "No. Our clinic automation handles administrative scheduling, OPD timings, reminders, and queue intake only—never clinical diagnosis or medical recommendations.",
      },
      {
        question: "How is patient contact information kept private?",
        answer:
          "We collect only minimum necessary scheduling fields, enforce HTTPS and access-controlled storage, and support self-hosted n8n workflows on your infrastructure.",
      },
      {
        question: "Can multiple doctors have separate schedules?",
        answer:
          "Yes. Each doctor or specialty can maintain an independent calendar and clinic-branch slot schedule.",
      },
      {
        question: "How quickly can a clinic launch appointment automation?",
        answer:
          "Single-clinic scheduling and WhatsApp reminder workflows usually go live within 10 to 14 days.",
      },
    ],
  },
  {
    id: "education",
    kind: "industry",
    route: "/industries/education",
    title: "Education Management System (EMS) Automation",
    shortTitle: "Education (EMS)",
    badge: "Schools, Coaching & Colleges",
    shortCaption:
      "Automate admissions, fee follow-ups, attendance, and parent updates cleanly.",
    directAnswerSummary:
      "Education Management System (EMS) Automation connects digital admission enquiry forms, fee reminder workflows, daily attendance syncing, and automated parent WhatsApp notifications for schools, coaching institutes, and colleges—saving administrative staff hours each week and keeping admissions organized.",
    whatsappButtonLabel: "Get Education EMS Demo on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! Please share the Education Management System (EMS) Automation demo.",
    platforms: ["Next.js", "n8n", "WhatsApp Business API", "Google Sheets / DB", "CRM"],
    beforeAfter: [
      {
        area: "Admission Enquiries",
        beforeManual: "Paper registers and delayed counsellor callbacks",
        afterAutomated: "Instant brochure delivery + counsellor callback slot booking",
      },
      {
        area: "Fee Follow-Ups",
        beforeManual: "Manual phone calls and overdue payment confusion",
        afterAutomated: "Scheduled polite due-date WhatsApp & receipt confirmations",
      },
      {
        area: "Attendance Sync",
        beforeManual: "End-of-month manual register tallies",
        afterAutomated: "Daily digital attendance updates triggering instant parent alerts",
      },
      {
        area: "Parent Circulars & Results",
        beforeManual: "Lost printed notices in student bags",
        afterAutomated: "Verified digital circulars and exam updates in seconds",
      },
    ],
    howToSteps: [
      {
        name: "Automate Admission Funnel",
        text: "Student inquiries from ads or website trigger course syllabus PDFs & counselling calls.",
      },
      {
        name: "Centralize Student Records",
        text: "Enrolled students sync cleanly into your EMS portal or structured database.",
      },
      {
        name: "Schedule Fee & Attendance Flows",
        text: "Role-based triggers send fee reminders, receipts, and daily absent alerts cleanly.",
      },
      {
        name: "Keep Parents Informed",
        text: "Automated exam schedules and holiday notices reach verified guardian WhatsApp numbers.",
      },
    ],
    faqs: [
      {
        question: "Can it integrate with Razorpay or UPI links for online fee reminders?",
        answer:
          "Yes. Fee reminder alerts can include official payment links and trigger instant verified PDF receipts once paid.",
      },
      {
        question: "Does it work for both coaching institutes and K-12 schools?",
        answer:
          "Yes. Modules adjust cleanly for batch counselling (coaching) or class-wise attendance and fee cycles (schools/colleges).",
      },
      {
        question: "Who has access to student and fee records?",
        answer:
          "Role-based access control (RBAC) separates admin, accounts, faculty, and parent views securely.",
      },
      {
        question: "How long does EMS Automation setup take?",
        answer:
          "Admission & WhatsApp notification modules typically launch in 2 weeks; full custom EMS portals take 3 to 5 weeks.",
      },
    ],
  },
  {
    id: "hospitality",
    kind: "industry",
    route: "/industries/hospitality",
    title: "Hotel Management System (HMS) Automation",
    shortTitle: "Hotel (HMS)",
    badge: "Hotels & Resorts",
    shortCaption:
      "24/7 room booking replies, guest check-in automation, and staff task routing.",
    directAnswerSummary:
      "Hotel Management System (HMS) Automation combines direct booking web portals, automated 24/7 room availability WhatsApp replies, pre-arrival digital check-in flows, and instant housekeeping task routing—helping hotels and resorts lower OTA commission reliance and streamline guest hospitality.",
    whatsappButtonLabel: "Get Hotel HMS Demo on WhatsApp",
    whatsappPrefill:
      "Hello Ataur Agency Team! Please share the Hotel Management System (HMS) Automation demo.",
    platforms: ["Next.js", "WhatsApp Business API", "n8n", "Google Calendar", "Razorpay", "CRM"],
    beforeAfter: [
      {
        area: "Room Enquiry Replies",
        beforeManual: "Front desk missing late-night tariff & room photo queries",
        afterAutomated: "24/7 WhatsApp room gallery, tariff card & direct booking link",
      },
      {
        area: "Direct vs OTA Share",
        beforeManual: "High repeat guest dependency on 3rd-party OTA commissions",
        afterAutomated: "Direct website + instant WhatsApp booking confirmations",
      },
      {
        area: "Guest Check-In Readiness",
        beforeManual: "Manual ID collection & lobby paperwork bottlenecks",
        afterAutomated: "Pre-arrival WhatsApp check-in checklist & Wi-Fi/map card",
      },
      {
        area: "Housekeeping Dispatch",
        beforeManual: "Verbal walkie/phone handoffs between front desk & staff",
        afterAutomated: "Checkout event auto-routes room turnover tasks to housekeeping",
      },
    ],
    howToSteps: [
      {
        name: "Capture Direct Booking Queries",
        text: "Hotel website, Google Maps, and WhatsApp inquiries enter your direct booking pipeline.",
      },
      {
        name: "Send Room Options & Confirm",
        text: "Automated flow shares AC/Deluxe/Suite details and direct advance payment links.",
      },
      {
        name: "Automate Pre-Arrival Check-In",
        text: "Guests receive check-in timings, property location pin, and support options before arrival.",
      },
      {
        name: "Dispatch Staff & Housekeeping",
        text: "Check-in and check-out triggers notify housekeeping and front-desk checklists cleanly.",
      },
    ],
    faqs: [
      {
        question: "Can this help our hotel get more direct bookings instead of OTA commissions?",
        answer:
          "Yes. Pairing fast Next.js room showcase pages with instant WhatsApp booking confirmations captures direct guests from Google Maps and social ads smoothly.",
      },
      {
        question: "Can guests pay a booking advance directly online?",
        answer:
          "Yes. We integrate server-verified Razorpay UPI/card advances or send official payment confirmation links cleanly.",
      },
      {
        question: "Does it support multi-room or banquet inquiries?",
        answer:
          "Yes. Conditional n8n switches route group, corporate, and wedding/banquet enquiries directly to your property manager.",
      },
      {
        question: "How long does Hotel HMS Automation take to set up?",
        answer:
          "WhatsApp room enquiry and check-in workflows deploy in 10 to 14 days; full direct booking websites take 2 to 4 weeks.",
      },
    ],
  },
];

export function getAutomationSpecByRoute(route: string): AutomationShowcaseSpec | undefined {
  return [...DIVISION_03_AUTOMATION_SPECS, ...INDUSTRY_AUTOMATION_SPECS].find(
    (s) => s.route === route
  );
}
