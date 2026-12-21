"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Phone, MessageCircle, Globe, Mail, Share2, Download, Lock, Check, ExternalLink } from "lucide-react";

interface DigitalCardAppProps {
  isLicensed: boolean;
  onRequestPurchase?: () => void;
}

export default function DigitalCardApp({ isLicensed, onRequestPurchase }: DigitalCardAppProps) {
  const [cardId, setCardId] = useState<string | null>(null);
  const [publishedSlug, setPublishedSlug] = useState<string>("");
  const [businessName, setBusinessName] = useState("Ataur Agency");
  const [personName, setPersonName] = useState("MD Ataur Ansari");
  const [role, setRole] = useState("Founder & Full-Stack Strategist");
  const [tagline, setTagline] = useState("Digital Marketing | Web & App Development | AI Automation");
  const [phone, setPhone] = useState("+917250570798");
  const [whatsapp, setWhatsapp] = useState("917250570798");
  const [email, setEmail] = useState("atauragency@gmail.com");
  const [website, setWebsite] = useState("https://www.atauragency.in");
  const [address, setAddress] = useState("Ranchi & Jamshedpur, Jharkhand");
  const [accentColor, setAccentColor] = useState("#7c3aed");
  const [logoDataUrl, setLogoDataUrl] = useState("");
  const [instagram, setInstagram] = useState("https://instagram.com/ataurway");
  const [linkedin, setLinkedin] = useState("https://linkedin.com");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined" && publishedSlug
      ? `${window.location.origin}/apps/digital-card/c/${publishedSlug}`
      : typeof window !== "undefined"
        ? `${window.location.origin}/apps/digital-card`
        : "";

  useEffect(() => {
    if (!isLicensed) return;
    fetch("/api/apps/digital-card/cards")
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        const first = res?.cards?.[0];
        if (first) {
          setCardId(first._id);
          setPublishedSlug(first.slug);
          setBusinessName(first.businessName);
          setPersonName(first.personName);
          setRole(first.role || "");
          setTagline(first.tagline || "");
          setPhone(first.phone || "");
          setWhatsapp(first.whatsapp || "");
          setEmail(first.email || "");
          setWebsite(first.website || "");
          setAddress(first.address || "");
          setAccentColor(first.accentColor || "#7c3aed");
          setLogoDataUrl(first.logoDataUrl || "");
          setInstagram(first.socials?.instagram || "");
          setLinkedin(first.socials?.linkedin || "");
        }
      })
      .catch(() => {});
  }, [isLicensed]);

  useEffect(() => {
    const target = shareUrl || website || "https://www.atauragency.in";
    QRCode.toDataURL(target, { width: 180, margin: 1 })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [shareUrl, website]);

  const handleLogoUpload = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublish = async () => {
    if (!isLicensed) {
      onRequestPurchase?.();
      return;
    }
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/apps/digital-card/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          _id: cardId,
          slug: publishedSlug || undefined,
          businessName,
          personName,
          role,
          tagline,
          phone,
          whatsapp,
          email,
          website,
          address,
          accentColor,
          logoDataUrl,
          socials: { instagram, linkedin },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to publish card");
      setCardId(data.card._id);
      setPublishedSlug(data.card.slug);
      setMsg("Digital card published & shareable link updated!");
    } catch (err: any) {
      setMsg(err.message);
    } finally {
      setSaving(false);
    }
  };

  const downloadVCard = () => {
    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${personName}`,
      `ORG:${businessName}`,
      `TITLE:${role}`,
      `TEL;TYPE=CELL:${phone}`,
      `EMAIL:${email}`,
      `URL:${website}`,
      `ADR:;;${address};;;;`,
      "END:VCARD",
    ].join("\n");
    const blob = new Blob([vcf], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${personName.replace(/\s+/g, "-").toLowerCase()}.vcf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyLink = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Editor */}
      <div className="lg:col-span-7 space-y-4 p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Business Name *</label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Your Name *</label>
            <input
              type="text"
              value={personName}
              onChange={(e) => setPersonName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Role / Title</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Brand Accent Color</label>
            <input
              type="color"
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value)}
              className="w-full h-9 rounded-xl cursor-pointer border border-gray-200 dark:border-white/10"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">Tagline</label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Call Phone</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">WhatsApp Number</label>
            <input
              type="text"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Website URL</label>
            <input
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Instagram URL</label>
            <input
              type="url"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">LinkedIn URL</label>
            <input
              type="url"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">Business Logo (PNG/JPG)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleLogoUpload(e.target.files?.[0] || null)}
            className="text-xs"
          />
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={handlePublish}
          className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg"
        >
          {isLicensed ? <Share2 size={16} /> : <Lock size={16} />}
          {isLicensed
            ? saving
              ? "Publishing Card..."
              : publishedSlug
                ? "Update & Save Public Card"
                : "Publish Shareable Digital Card"
            : "Buy License (₹199) to Publish Public Share Link"}
        </button>

        {msg && <p className="text-xs font-bold text-emerald-600 text-center">{msg}</p>}

        {publishedSlug && (
          <div className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-purple-500/30 flex items-center justify-between gap-2">
            <span className="text-xs font-mono truncate">{shareUrl}</span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={copyLink}
                className="px-2.5 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-bold flex items-center gap-1"
              >
                {copied ? <Check size={12} /> : <Share2 size={12} />}
                {copied ? "Copied" : "Copy"}
              </button>
              <a
                href={`/apps/digital-card/c/${publishedSlug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg bg-gray-100 dark:bg-white/10"
                title="Open public card"
              >
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Visiting Card Live Preview */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="w-full max-w-sm rounded-[2rem] overflow-hidden border border-gray-200 dark:border-white/15 bg-white dark:bg-gray-900 shadow-2xl">
          <div className="p-6 text-white text-center" style={{ backgroundColor: accentColor }}>
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur mx-auto mb-3 flex items-center justify-center overflow-hidden border-2 border-white/40">
              {logoDataUrl ? (
                <img src={logoDataUrl} alt={businessName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-2xl font-black">{businessName.slice(0, 2).toUpperCase()}</span>
              )}
            </div>
            <h3 className="text-xl font-black">{businessName}</h3>
            <p className="text-sm font-semibold opacity-95 mt-0.5">{personName}</p>
            <p className="text-xs opacity-80">{role}</p>
          </div>

          <div className="p-5 space-y-4">
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">{tagline}</p>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${phone}`}
                className="py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Phone size={14} /> Call Now
              </a>
              <a
                href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
              <a
                href={`mailto:${email}`}
                className="py-2.5 rounded-xl bg-gray-100 dark:bg-white/10 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Mail size={14} /> Email
              </a>
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 rounded-xl bg-gray-100 dark:bg-white/10 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Globe size={14} /> Website
              </a>
            </div>

            <button
              type="button"
              onClick={downloadVCard}
              className="w-full py-2.5 rounded-xl border border-gray-200 dark:border-white/15 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5"
            >
              <Download size={14} /> Save Contact (.vcf)
            </button>

            {qrDataUrl && (
              <div className="flex flex-col items-center pt-2 border-t border-gray-100 dark:border-white/10">
                <img src={qrDataUrl} alt="Card QR" className="w-28 h-28 rounded-xl" />
                <span className="text-[10px] text-gray-400 mt-1">Scan to open visiting card</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
