export interface AppScreenshot {
  title: string;
  caption: string;
  previewType: string;
  imageUrl?: string;
}

export interface AppCatalogItem {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category:
    | "Productivity"
    | "Finance & Billing"
    | "Utilities"
    | "Marketing & Identity"
    | "Health & Field";
  price: number;
  originalPrice: number;
  iconName: string;
  accentGradient: string;
  accentColor: string;
  badge?: string;
  features: string[];
  demoHighlights: string[];
  screenshots: AppScreenshot[];
  requiresPermissions: {
    name: string;
    reason: string;
  }[];
  thirdPartyDisclosure: string;
  faqs: {
    question: string;
    answer: string;
  }[];
  sortOrder: number;
  isEnabled: boolean;
}

export const LICENSE_PRICING_DISCLOSURE =
  "Prices shown are suggested one-time lifetime software license fees for the Ataur Agency web & PWA application. Any optional third-party hosting, custom domain, cloud storage, SMS/WhatsApp API, or external AI API usage charges (if you connect external providers) are billed separately by those providers.";

export const INITIAL_APPS_CATALOG: AppCatalogItem[] = [
  {
    slug: "qr-studio",
    name: "Ataur QR Studio",
    shortName: "QR Studio",
    tagline: "Generate custom Website, WhatsApp, Wi-Fi & UPI QR codes with crisp PNG export.",
    description:
      "A fast, privacy-first QR code designer built for Indian businesses, restaurants, retail stores, and creators. Create branded Website, WhatsApp direct-chat, Wi-Fi auto-connect, and UPI payment QR codes with custom foreground/background colors, error correction, and instant high-DPI PNG downloads.",
    category: "Utilities",
    price: 99,
    originalPrice: 299,
    iconName: "QrCode",
    accentGradient: "from-blue-600 to-indigo-600",
    accentColor: "#2563eb",
    badge: "Bestseller",
    features: [
      "Website & Landing Page QR generator",
      "WhatsApp pre-filled message QR generator",
      "Wi-Fi SSID & password instant-join QR",
      "UPI payment QR generator (VPA, Payee Name, Amount)",
      "Custom foreground/background colors, margin & error correction",
      "High-resolution PNG export with optional label frame",
    ],
    demoHighlights: [
      "Generate live Website & WhatsApp QR codes in demo mode",
      "Preview real-time color & size customization",
      "Test sample UPI & Wi-Fi payloads before buying",
    ],
    screenshots: [
      {
        title: "Multi-Mode QR Builder",
        caption: "Switch between Website, WhatsApp, Wi-Fi, and UPI payloads in one click.",
        previewType: "qr-builder",
      },
      {
        title: "Brand Color & Export Studio",
        caption: "Customize module colors, quiet zone, and download print-ready PNGs.",
        previewType: "qr-export",
      },
    ],
    requiresPermissions: [],
    thirdPartyDisclosure:
      "Runs 100% locally in your browser with no external QR API fees. Separate printing or custom domain costs are not included.",
    faqs: [
      {
        question: "Do the QR codes expire?",
        answer:
          "No. Ataur QR Studio generates static standard QR codes directly on your device, so they never expire and have zero monthly scan limits.",
      },
      {
        question: "Does UPI QR work with PhonePe, GPay, and Paytm?",
        answer:
          "Yes, it uses the standard NPCI upi://pay URI format supported by all major Indian UPI apps.",
      },
    ],
    sortOrder: 1,
    isEnabled: true,
  },
  {
    slug: "smart-calculator",
    name: "Ataur Smart Calculator",
    shortName: "Smart Calc",
    tagline: "All-in-one GST, Percentage, Discount, EMI & Basic calculator with history.",
    description:
      "Built for business owners, freelancers, shopkeepers, and shoppers. Compute GST-inclusive and GST-exclusive amounts, percentage changes, multi-step retail discounts, loan EMIs with interest breakdown, and standard arithmetic with persistent calculation history.",
    category: "Finance & Billing",
    price: 99,
    originalPrice: 249,
    iconName: "Calculator",
    accentGradient: "from-emerald-600 to-teal-600",
    accentColor: "#059669",
    badge: "Offline Ready",
    features: [
      "GST Calculator (5%, 12%, 18%, 28% & custom rates, Inclusive/Exclusive)",
      "Percentage Calculator (markup, margin, share, change)",
      "Discount Calculator with dual-discount & tax preview",
      "Loan EMI Calculator with principal vs interest breakdown",
      "Full Basic Scientific/Standard Calculator pad",
      "Persistent Calculation History with one-click copy",
    ],
    demoHighlights: [
      "Test GST, EMI, and Discount tabs interactively",
      "See live CGST + SGST split calculations",
      "Try up to 3 demo history entries before unlocking full persistence",
    ],
    screenshots: [
      {
        title: "GST & Tax Split Engine",
        caption: "Instant CGST/SGST and IGST breakdown for inclusive or exclusive pricing.",
        previewType: "calc-gst",
      },
      {
        title: "EMI & Discount Modes",
        caption: "Visual principal-to-interest ratio and quick history recall.",
        previewType: "calc-emi",
      },
    ],
    requiresPermissions: [],
    thirdPartyDisclosure:
      "Pure client-side financial math utility. Optional cloud history sync uses your Ataur Agency customer account with no extra API fees.",
    faqs: [
      {
        question: "Does it work without internet once installed as a PWA?",
        answer:
          "Yes! All 5 calculator modes and local calculation history work completely offline.",
      },
      {
        question: "Can it calculate both adding GST and removing GST?",
        answer:
          "Yes, you can toggle between GST Exclusive (+GST) and GST Inclusive (extract GST) modes.",
      },
    ],
    sortOrder: 2,
    isEnabled: true,
  },
  {
    slug: "invoice-maker",
    name: "Ataur Invoice Maker",
    shortName: "Invoice Maker",
    tagline: "Create GST & non-GST invoices, download PDFs, and share via WhatsApp.",
    description:
      "Generate clean, client-ready invoices in under 60 seconds. Supports both GST (CGST/SGST/IGST & GSTIN) and non-GST billing, itemized products/services, discounts, automatic totals, instant vector PDF download, and one-tap WhatsApp summary sharing.",
    category: "Finance & Billing",
    price: 199,
    originalPrice: 499,
    iconName: "FileSpreadsheet",
    accentGradient: "from-indigo-600 to-violet-600",
    accentColor: "#4f46e5",
    badge: "Most Popular",
    features: [
      "GST (CGST/SGST/IGST) and Non-GST invoice modes",
      "Saved business profile & customer billing details",
      "Unlimited product & service line items with HSN/SAC support",
      "Automatic subtotal, tax, discount & grand total calculations",
      "Clean, print-ready PDF generation & download",
      "One-click invoice summary sharing via WhatsApp",
    ],
    demoHighlights: [
      "Edit a pre-filled sample invoice and preview live totals",
      "Toggle GST vs Non-GST tax calculation",
      "Preview PDF layout (watermarked in demo; unwatermarked when licensed)",
    ],
    screenshots: [
      {
        title: "Live Invoice Composer",
        caption: "Add business info, client GSTIN, line items, and tax rates effortlessly.",
        previewType: "invoice-editor",
      },
      {
        title: "Instant PDF & WhatsApp Share",
        caption: "Export crisp A4 PDFs and send payment reminders on WhatsApp.",
        previewType: "invoice-pdf",
      },
    ],
    requiresPermissions: [],
    thirdPartyDisclosure:
      "One-time software license. PDF generation runs in your browser. Sending messages through WhatsApp opens your own WhatsApp app/account; WhatsApp Business API automation (if added separately) incurs Meta/Twilio charges.",
    faqs: [
      {
        question: "Can I create both GST and non-GST invoices?",
        answer:
          "Yes, a single toggle switches between Non-GST receipts and GST tax invoices with intra-state (CGST+SGST) or inter-state (IGST) calculation.",
      },
      {
        question: "Are my invoices stored privately?",
        answer:
          "Yes, licensed users can save drafts privately in their isolated customer account and locally on their device.",
      },
    ],
    sortOrder: 3,
    isEnabled: true,
  },
  {
    slug: "expense-tracker",
    name: "Ataur Expense Tracker",
    shortName: "Expense Tracker",
    tagline: "Track daily income, expenses, budgets, savings, EMIs & export CSV reports.",
    description:
      "Take control of personal and business cash flow. Record daily income and expenses, set monthly category budgets, monitor savings goals and active EMIs, inspect monthly visual reports, and export clean CSV spreadsheets anytime.",
    category: "Finance & Billing",
    price: 149,
    originalPrice: 399,
    iconName: "Wallet",
    accentGradient: "from-cyan-600 to-blue-600",
    accentColor: "#0891b2",
    features: [
      "Daily income and expense ledger with quick-add",
      "Monthly budget limits with live utilization bars",
      "Customizable categories (Food, Travel, Bills, Marketing, Payroll, etc.)",
      "Savings goal tracker with progress percentage",
      "Recurring EMI tracker with due-date reminders",
      "Monthly breakdown charts & 1-click CSV export",
    ],
    demoHighlights: [
      "Explore sample monthly cash-flow dashboard with sample transactions",
      "Add test entries in demo mode to see budget bars update live",
      "Preview monthly report breakdown",
    ],
    screenshots: [
      {
        title: "Cash Flow & Budget Pulse",
        caption: "See income, expenses, net savings, and EMI commitments at a glance.",
        previewType: "expense-overview",
      },
      {
        title: "Category Analytics & CSV Export",
        caption: "Spot top spending categories and download spreadsheet-ready CSVs.",
        previewType: "expense-report",
      },
    ],
    requiresPermissions: [],
    thirdPartyDisclosure:
      "One-time license for the Expense Tracker app. Bank-feed APIs are not included; all entries are private and user-managed.",
    faqs: [
      {
        question: "Can I export my data to Excel or Google Sheets?",
        answer:
          "Yes, the Export CSV button generates a standard UTF-8 CSV file compatible with Excel, Google Sheets, and accounting tools.",
      },
      {
        question: "Is demo data mixed with my real expenses?",
        answer:
          "Never. Demo mode uses isolated sample records clearly labeled as Demo Mode, separate from your personal licensed ledger.",
      },
    ],
    sortOrder: 4,
    isEnabled: true,
  },
  {
    slug: "pdf-tools",
    name: "Ataur PDF Tools",
    shortName: "PDF Tools",
    tagline: "Image to PDF, Merge, Split & Compress PDFs securely inside your browser.",
    description:
      "Handle sensitive contracts, bills, Aadhaar/PAN scans, and presentations without uploading them to unknown third-party servers. Convert images to PDF, merge multiple PDFs, split page ranges, and optimize PDF size directly on your device.",
    category: "Utilities",
    price: 149,
    originalPrice: 399,
    iconName: "FileText",
    accentGradient: "from-rose-600 to-orange-600",
    accentColor: "#e11d48",
    badge: "100% Client-Side",
    features: [
      "Image to PDF converter (JPG, PNG, WebP with page sizing)",
      "Merge multiple PDF files in custom order",
      "Split PDF by page range or extract specific pages",
      "Compress / optimize PDF stream & image quality",
      "Instant local download of processed PDFs",
      "Zero server upload — files stay strictly on your device",
    ],
    demoHighlights: [
      "Test Image-to-PDF and Merge with sample/small files in demo mode",
      "Inspect page count and file size reduction live",
      "See client-side privacy guarantee in action",
    ],
    screenshots: [
      {
        title: "4-in-1 PDF Toolkit",
        caption: "Image to PDF, Merge, Split, and Compress tabs in one clean workspace.",
        previewType: "pdf-tools",
      },
      {
        title: "Local Privacy Processing",
        caption: "Documents are processed in-memory in your browser — never uploaded.",
        previewType: "pdf-secure",
      },
    ],
    requiresPermissions: [
      {
        name: "Local File Access (File Picker)",
        reason: "Required only when you select PDF or image files from your device for local processing.",
      },
    ],
    thirdPartyDisclosure:
      "All PDF processing executes locally in your browser via WebAssembly/JS with zero cloud storage or server bandwidth fees.",
    faqs: [
      {
        question: "Are my PDFs uploaded to Ataur Agency servers?",
        answer:
          "No. Every merge, split, image-to-PDF, and optimization operation runs entirely inside your browser memory.",
      },
      {
        question: "How much can Compress PDF reduce file size?",
        answer:
          "Using object-stream optimization and metadata cleanup reduces structural overhead; for image-heavy PDFs you can also adjust image quality before PDF conversion.",
      },
    ],
    sortOrder: 5,
    isEnabled: true,
  },
  {
    slug: "daily-reminder",
    name: "Ataur Daily Reminder",
    shortName: "Daily Reminder",
    tagline: "Daily task, medicine & water reminders with habit streaks & notifications.",
    description:
      "Stay consistent every single day. Schedule daily tasks, medicine doses, hydration/water reminders, and recurring habits with clean streak tracking and native browser notification permission handling.",
    category: "Productivity",
    price: 149,
    originalPrice: 349,
    iconName: "BellRing",
    accentGradient: "from-amber-500 to-orange-600",
    accentColor: "#d97706",
    features: [
      "Daily task reminders with priority & time slots",
      "Medicine reminder schedule (Morning / Afternoon / Night)",
      "Water intake reminder intervals & daily cup counter",
      "Daily habit tracker with completion streaks",
      "Browser notification permission status & test alert",
      "Local & account-synced reminder lists",
    ],
    demoHighlights: [
      "Try checking off sample tasks, medicine doses, and water cups",
      "Test notification permission prompt & preview alert",
      "Track daily habit completion percentage",
    ],
    screenshots: [
      {
        title: "Tasks, Medicine & Water Hub",
        caption: "Unified daily checklist with quick toggles for doses and hydration.",
        previewType: "reminder-hub",
      },
      {
        title: "Habit Streaks & Browser Alerts",
        caption: "Manage notification permissions clearly and build daily consistency.",
        previewType: "reminder-habits",
      },
    ],
    requiresPermissions: [
      {
        name: "Browser Notifications",
        reason: "Used solely to display your scheduled task, medicine, and water reminders on your device.",
      },
    ],
    thirdPartyDisclosure:
      "Uses standard Web Notifications API locally. Optional SMS/WhatsApp push reminders are not included in the base ₹149 software license.",
    faqs: [
      {
        question: "Do reminders work if I deny notification permission?",
        answer:
          "Yes, your task list, medicine schedule, water counter, and habit streaks still work inside the app with visual in-app alerts.",
      },
      {
        question: "Can I use it on mobile home screen?",
        answer:
          "Yes, install Ataur Daily Reminder as a PWA on Android or iOS for instant home-screen launch.",
      },
    ],
    sortOrder: 6,
    isEnabled: true,
  },
  {
    slug: "digital-card",
    name: "Ataur Digital Card",
    shortName: "Digital Card",
    tagline: "Create & share interactive digital visiting cards with WhatsApp, Call & QR.",
    description:
      "Replace paper business cards with a modern, mobile-first digital visiting card. Add your business name, logo, designation, phone, WhatsApp, website, social handles, and publish a unique shareable link plus downloadable vCard & QR.",
    category: "Marketing & Identity",
    price: 199,
    originalPrice: 599,
    iconName: "Contact2",
    accentGradient: "from-purple-600 to-pink-600",
    accentColor: "#9333ea",
    badge: "Agency Favorite",
    features: [
      "Interactive digital visiting card builder",
      "Business name, designation, tagline & custom logo upload",
      "One-tap Call, WhatsApp, Email & Website buttons",
      "Instagram, LinkedIn, YouTube & Facebook social links",
      "Unique shareable public card URL (/apps/digital-card/c/...)",
      "Auto-generated QR code & Save Contact (.vcf) download",
    ],
    demoHighlights: [
      "Customize a sample digital visiting card in real time",
      "Preview mobile card design and tap-to-WhatsApp actions",
      "Generate QR preview for your card",
    ],
    screenshots: [
      {
        title: "Card Designer & Live Mobile Preview",
        caption: "Edit logo, brand accent, contact buttons, and social links side by side.",
        previewType: "card-builder",
      },
      {
        title: "Shareable Link & vCard QR",
        caption: "Clients scan or tap to save your contact and message on WhatsApp.",
        previewType: "card-share",
      },
    ],
    requiresPermissions: [
      {
        name: "File Upload (Logo Image)",
        reason: "Used only to attach your business logo to your digital visiting card.",
      },
    ],
    thirdPartyDisclosure:
      "Includes hosted shareable card page under atauragency.in. Custom standalone domain mapping or bulk team seats are quoted separately.",
    faqs: [
      {
        question: "Can people open my digital card without installing any app?",
        answer:
          "Yes! Your shareable card link opens directly in any mobile or desktop browser with one-tap Call, WhatsApp, and Save Contact.",
      },
      {
        question: "Can I update my phone number or links later?",
        answer:
          "Yes, your published card updates immediately while keeping the exact same shareable URL and QR code.",
      },
    ],
    sortOrder: 7,
    isEnabled: true,
  },
  {
    slug: "gps-camera",
    name: "Ataur GPS Camera",
    shortName: "GPS Camera",
    tagline: "Geo-tagged photo & video capture with live coordinates, timestamp & map.",
    description:
      "Built for field inspections, real estate visits, construction audits, delivery proofs, and travel logs. Capture photos and videos stamped with real-time GPS latitude/longitude, reverse-geocoded location label, local timestamp, interactive map preview, and instant export/share.",
    category: "Health & Field",
    price: 199,
    originalPrice: 499,
    iconName: "MapPin",
    accentGradient: "from-sky-600 to-blue-700",
    accentColor: "#0284c7",
    badge: "Field Ready",
    features: [
      "Live camera photo capture with embedded GPS watermark",
      "Video recording with real-time GPS & timestamp overlay",
      "Precision latitude, longitude, accuracy & altitude metadata",
      "Interactive map preview pinpointing capture location",
      "Custom project/site note tag on stamped media",
      "One-tap image/video download & share",
    ],
    demoHighlights: [
      "Preview GPS stamp watermark on sample/camera view",
      "Test location coordinate formatting & interactive map pin",
      "Inspect permission prompts with transparent explanations",
    ],
    screenshots: [
      {
        title: "Live Geo-Stamped Viewfinder",
        caption: "Real-time camera feed with GPS coordinates, address & date overlay.",
        previewType: "gps-viewfinder",
      },
      {
        title: "Map Preview & Media Export",
        caption: "Verify exact coordinates on map and download stamped evidence.",
        previewType: "gps-map",
      },
    ],
    requiresPermissions: [
      {
        name: "Camera & Microphone",
        reason: "Required to capture live photos and record field inspection videos inside the app.",
      },
      {
        name: "GPS / Location",
        reason: "Required to read your latitude, longitude, and accuracy for embedding authentic location stamps.",
      },
    ],
    thirdPartyDisclosure:
      "Camera and GPS processing happen directly in your browser. Interactive map tiles use OpenStreetMap; high-volume commercial map tile APIs or cloud media archival storage are separate if configured.",
    faqs: [
      {
        question: "Why does Ataur GPS Camera ask for Camera and Location permissions?",
        answer:
          "Camera permission enables live photo/video capture, and Location permission provides accurate GPS coordinates to stamp onto your media.",
      },
      {
        question: "Does it work on mobile browsers?",
        answer:
          "Yes, it supports rear/front camera switching on mobile Chrome/Safari and installs cleanly as a PWA.",
      },
    ],
    sortOrder: 8,
    isEnabled: true,
  },
  {
    slug: "ai-health-tracker",
    name: "Ataur AI Health Tracker",
    shortName: "AI Health",
    tagline: "Daily activity, water intake, wellness insights & general AI lifestyle tips.",
    description:
      "A mindful personal wellness companion to log daily steps/activity, water intake, sleep hours, and mood, plus view clear trend summaries and rule-based / AI-assisted general wellness suggestions. Includes strict data privacy isolation and clear non-medical disclaimers.",
    category: "Health & Field",
    price: 199,
    originalPrice: 499,
    iconName: "HeartPulse",
    accentGradient: "from-teal-500 to-emerald-600",
    accentColor: "#10b981",
    badge: "Privacy First",
    features: [
      "Daily activity & movement duration tracker",
      "Interactive water intake cup/ml tracker",
      "Sleep & energy check-in log (minimal necessary data only)",
      "Weekly wellness score & hydration trend insights",
      "General lifestyle & hydration wellness suggestions",
      "Strict medical disclaimer & isolated per-user storage",
    ],
    demoHighlights: [
      "Explore sample 7-day wellness dashboard & hydration chart",
      "Generate general wellness tips based on sample activity inputs",
      "Review transparent privacy & non-medical scope",
    ],
    screenshots: [
      {
        title: "Daily Wellness & Hydration Ring",
        caption: "Log water intake, active minutes, and rest with zero clutter.",
        previewType: "health-dashboard",
      },
      {
        title: "General Wellness Insights",
        caption: "Actionable hydration and movement tips with clear medical disclaimer.",
        previewType: "health-insights",
      },
    ],
    requiresPermissions: [],
    thirdPartyDisclosure:
      "Includes built-in deterministic general wellness insights at zero extra cost. If you later connect a custom external LLM API (e.g., Gemini/OpenAI) for custom coaching, external API token charges apply separately. Not a medical device or clinical diagnosis tool.",
    faqs: [
      {
        question: "Is this a medical diagnosis app?",
        answer:
          "No. Ataur AI Health Tracker provides general wellness tracking and lifestyle suggestions only. It is not a medical diagnosis, treatment, or substitute for a qualified healthcare professional.",
      },
      {
        question: "Who can see my wellness logs?",
        answer:
          "Only you. Demo mode stays strictly in temporary browser state, and licensed account logs are isolated to your authenticated user ID.",
      },
    ],
    sortOrder: 9,
    isEnabled: true,
  },
  {
    slug: "notes",
    name: "Ataur Notes & To-Do",
    shortName: "Notes & To-Do",
    tagline: "Rich notes, daily tasks, categories, instant search, local persistence & export.",
    description:
      "Capture ideas, meeting notes, client briefs, and daily to-dos in one distraction-free workspace. Organize with color categories, search instantaneously, check off tasks, persist data locally offline, and export notes as Markdown or TXT.",
    category: "Productivity",
    price: 99,
    originalPrice: 249,
    iconName: "StickyNote",
    accentGradient: "from-violet-600 to-indigo-600",
    accentColor: "#7c3aed",
    features: [
      "Create, edit & pin rich text/markdown notes",
      "Integrated daily to-do list with completion progress",
      "Color-coded categories (Work, Personal, Ideas, Clients)",
      "Instant full-text search across notes & tasks",
      "Automatic local persistence (works offline)",
      "One-click Export as Markdown (.md) or JSON backup",
    ],
    demoHighlights: [
      "Create and filter sample notes and check off demo tasks",
      "Test category filters & instant search",
      "Preview Markdown export output",
    ],
    screenshots: [
      {
        title: "Split Notes & Task Board",
        caption: "Manage quick checklists alongside structured meeting notes.",
        previewType: "notes-board",
      },
      {
        title: "Category Filter & Export",
        caption: "Find any note in milliseconds and export clean Markdown files.",
        previewType: "notes-export",
      },
    ],
    requiresPermissions: [],
    thirdPartyDisclosure:
      "One-time lifetime software license. Local offline storage is free; optional cloud account sync uses your Ataur Agency customer account.",
    faqs: [
      {
        question: "Will I lose my notes if I go offline?",
        answer:
          "No. Notes and tasks are automatically persisted locally in your browser and synced when you save in your licensed account.",
      },
      {
        question: "Can I export all my notes?",
        answer:
          "Yes, you can export individual notes as Markdown (.md) or download a full JSON backup anytime.",
      },
    ],
    sortOrder: 10,
    isEnabled: true,
  },
];

export function getCatalogAppBySlug(slug: string): AppCatalogItem | undefined {
  return INITIAL_APPS_CATALOG.find((app) => app.slug === slug);
}
