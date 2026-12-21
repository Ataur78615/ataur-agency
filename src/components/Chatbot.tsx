"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
}

const QA_DATA = [
  {
    q: "What does Ataur Agency do?",
    a: "Ataur Agency builds custom Next.js websites, web and SaaS applications, AI & n8n workflow automations, SEO & performance marketing campaigns, authorized security audits, and installable PWA micro-apps (/apps).",
  },
  {
    q: "What is your tagline and focus?",
    a: "We Build. We Automate. We Grow. We help ambitious businesses in India, the US, the UK, UAE, Australia, and Canada turn digital ideas into measurable business systems.",
  },
  {
    q: "How can I contact Ataur Agency?",
    a: "You can reach us on WhatsApp or phone at +91 7250570798, email atauragency@gmail.com, or submit a custom project enquiry on our Contact page.",
  },
  {
    q: "Tell me about HotelUpWala and MyNextTrip",
    a: "HotelUpWala (hotelupwala.com) is a hotel listing and reservation platform, and MyNextTrip (mynexttrip.in) is a curated travel booking portal—both built with Next.js and TypeScript.",
  },
  {
    q: "What services do you offer?",
    a: "Our three divisions cover: 1) Technology & Software Development (Websites, Next.js, E-commerce, CRM/ERP, SaaS), 2) Digital Growth & Marketing (SEO, Google/Meta Ads, Social Media, GBP), and 3) AI Automation & Authorized Cybersecurity.",
  },
  {
    q: "How is pricing structured?",
    a: "Custom business websites start from ₹25,000 INR ($499 USD), web apps/e-commerce from ₹65,000 INR ($1,200 USD), and growth + automation retainers from ₹30,000/mo ($600 USD). Visit /pricing or request a tailored quote.",
  },
];

const SUGGESTIONS = [
  "What services do you offer?",
  "How is pricing structured?",
  "Do you work internationally?",
  "Tell me about HotelUpWala",
  "How can I contact you?",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Welcome to Ataur Agency. How can we help you build, automate, or grow your business today?",
      sender: "bot",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(2);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const findResponse = (input: string): string => {
    const lower = input.toLowerCase();

    if (lower.includes("price") || lower.includes("pricing") || lower.includes("cost") || lower.includes("quote")) {
      return "Custom business websites start at ₹25,000 ($499 USD), full-stack web apps/e-commerce at ₹65,000 ($1,200 USD), and monthly growth + automation retainers at ₹30,000 ($600 USD). Visit /pricing or /contact for a tailored scope.";
    }
    if (lower.includes("international") || lower.includes("usa") || lower.includes("uk") || lower.includes("uae") || lower.includes("dubai") || lower.includes("australia") || lower.includes("canada")) {
      return "Yes, we work with clients across India, the United States, the United Kingdom, UAE, Australia, and Canada with scheduled overlap windows and transparent milestone billing in INR or USD.";
    }
    if (lower.includes("project") || lower.includes("portfolio") || lower.includes("case") || lower.includes("hotel") || lower.includes("trip")) {
      return "Our featured work includes MyNextTrip, HotelUpWala, Stayzzy Bloom, Service247, AI Scam Checker, and Invest Secure. Explore full details at /projects or /case-studies.";
    }
    if (lower.includes("app") || lower.includes("pwa") || lower.includes("marketplace")) {
      return "We offer 10 installable PWA utility micro-apps starting at ₹99 one-time license (with free interactive demos) at /apps.";
    }
    if (lower.includes("contact") || lower.includes("whatsapp") || lower.includes("email") || lower.includes("phone") || lower.includes("call")) {
      return "Reach us on WhatsApp at +91 7250570798 or email atauragency@gmail.com. You can also book a consultation via /contact.";
    }

    const match = QA_DATA.find((item) => {
      const q = item.q.toLowerCase();
      return lower.includes(q) || q.includes(lower);
    });
    if (match) return match.a;

    return "Thanks for your question. Share your project requirements on /contact or message our team directly on WhatsApp (+91 7250570798) for a tailored response.";
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    const userId = nextIdRef.current;
    nextIdRef.current += 1;
    const botId = nextIdRef.current;
    nextIdRef.current += 1;
    const userMsg: Message = { id: userId, text, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: botId,
        text: findResponse(text),
        sender: "bot",
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 500);
  };

  return (
    <>
      <motion.button
        type="button"
        initial={false}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close Ataur Agency Assistant" : "Open Ataur Agency Assistant"}
        aria-expanded={isOpen}
        className="fixed bottom-[30px] right-[30px] z-[1001] w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full shadow-2xl flex items-center justify-center text-white border-2 border-white/20 cursor-pointer"
      >
        {isOpen ? (
          <span className="text-lg font-bold leading-none" aria-hidden="true">✕</span>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            className="fixed bottom-24 right-6 md:right-8 z-[1001] w-[90vw] md:w-[390px] h-[540px] max-h-[78vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 dark:border-white/10"
          >
            <div className="p-5 bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Ataur Agency Assistant</h3>
                <p className="text-xs text-blue-200">We Build. We Automate. We Grow.</p>
              </div>
              <button
                type="button"
                aria-label="Close Ataur Agency Assistant"
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 dark:bg-slate-950/60 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-blue-600 text-white rounded-tr-none"
                        : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-white/10 rounded-tl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="text-xs text-slate-400">Typing...</div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length < 4 && !isTyping && (
              <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/60 flex gap-2 overflow-x-auto">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSend(s)}
                    className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-full text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 whitespace-nowrap cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-white/10 flex gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about services, pricing, or apps..."
                className="flex-1 px-4 py-2.5 bg-slate-100 dark:bg-white/5 rounded-xl text-xs sm:text-sm outline-none text-slate-900 dark:text-white"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
