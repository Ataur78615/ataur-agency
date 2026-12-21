"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Download, Globe, MessageCircle, Wifi, IndianRupee, Lock, Save, Trash2 } from "lucide-react";

interface QRStudioAppProps {
  isLicensed: boolean;
  onRequestPurchase?: () => void;
}

type QRMode = "website" | "whatsapp" | "wifi" | "upi";

interface SavedQR {
  id: string;
  label: string;
  mode: QRMode;
  payload: string;
  fgColor: string;
  bgColor: string;
}

export default function QRStudioApp({ isLicensed, onRequestPurchase }: QRStudioAppProps) {
  const [mode, setMode] = useState<QRMode>("website");
  const [websiteUrl, setWebsiteUrl] = useState("https://www.atauragency.in");
  const [waNumber, setWaNumber] = useState("917250570798");
  const [waMessage, setWaMessage] = useState("Hello! I scanned your QR code.");
  const [wifiSsid, setWifiSsid] = useState("AtaurOffice_5G");
  const [wifiPass, setWifiPass] = useState("Welcome@2026");
  const [wifiAuth, setWifiAuth] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [upiId, setUpiId] = useState("merchant@upi");
  const [upiName, setUpiName] = useState("Ataur Agency");
  const [upiAmount, setUpiAmount] = useState("99");

  const [fgColor, setFgColor] = useState("#0f172a");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [size, setSize] = useState(320);
  const [ecLevel, setEcLevel] = useState<"L" | "M" | "Q" | "H">("M");
  const [labelText, setLabelText] = useState("Scan Me");
  const [savedQRs, setSavedQRs] = useState<SavedQR[]>([]);
  const [saveMessage, setSaveMessage] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const buildPayload = () => {
    switch (mode) {
      case "website":
        return websiteUrl.trim() || "https://www.atauragency.in";
      case "whatsapp": {
        const clean = waNumber.replace(/\D/g, "");
        return `https://wa.me/${clean}?text=${encodeURIComponent(waMessage)}`;
      }
      case "wifi":
        return `WIFI:T:${wifiAuth};S:${wifiSsid};P:${wifiAuth === "nopass" ? "" : wifiPass};;`;
      case "upi": {
        const amt = upiAmount.trim() ? `&am=${encodeURIComponent(upiAmount.trim())}` : "";
        return `upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=${encodeURIComponent(upiName.trim())}${amt}&cu=INR`;
      }
    }
  };

  const payload = buildPayload();

  useEffect(() => {
    if (!isLicensed) return;
    fetch("/api/apps/qr-studio/data")
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.data?.savedQRs) setSavedQRs(res.data.savedQRs);
      })
      .catch(() => {});
  }, [isLicensed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    QRCode.toCanvas(
      canvas,
      payload,
      {
        width: size,
        margin: 2,
        errorCorrectionLevel: ecLevel,
        color: { dark: fgColor, light: bgColor },
      },
      (err) => {
        if (err) console.error(err);
      }
    );
  }, [payload, size, ecLevel, fgColor, bgColor]);

  const handleDownloadPng = () => {
    const qrCanvas = canvasRef.current;
    if (!qrCanvas) return;

    const exportCanvas = document.createElement("canvas");
    const pad = 24;
    const footerH = labelText.trim() ? 42 : 12;
    exportCanvas.width = qrCanvas.width + pad * 2;
    exportCanvas.height = qrCanvas.height + pad * 2 + footerH;
    const ctx = exportCanvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ctx.drawImage(qrCanvas, pad, pad);

    if (labelText.trim()) {
      ctx.fillStyle = fgColor;
      ctx.font = "bold 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(labelText.trim(), exportCanvas.width / 2, qrCanvas.height + pad + 28);
    }

    if (!isLicensed) {
      ctx.fillStyle = "rgba(37, 99, 235, 0.7)";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("DEMO • Ataur QR Studio", exportCanvas.width - 12, exportCanvas.height - 8);
    }

    const link = document.createElement("a");
    link.download = `ataur-qr-${mode}.png`;
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
  };

  const handleSavePreset = async () => {
    if (!isLicensed) {
      onRequestPurchase?.();
      return;
    }
    const next: SavedQR[] = [
      {
        id: Date.now().toString(36),
        label: labelText || `${mode.toUpperCase()} QR`,
        mode,
        payload,
        fgColor,
        bgColor,
      },
      ...savedQRs.slice(0, 14),
    ];
    setSavedQRs(next);
    await fetch("/api/apps/qr-studio/data", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: { savedQRs: next } }),
    });
    setSaveMessage("Saved to your account!");
    setTimeout(() => setSaveMessage(""), 2500);
  };

  const handleDeleteSaved = async (id: string) => {
    const next = savedQRs.filter((q) => q.id !== id);
    setSavedQRs(next);
    await fetch("/api/apps/qr-studio/data", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: { savedQRs: next } }),
    });
  };

  const modes: { id: QRMode; label: string; icon: any }[] = [
    { id: "website", label: "Website", icon: Globe },
    { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
    { id: "wifi", label: "Wi-Fi", icon: Wifi },
    { id: "upi", label: "UPI Pay", icon: IndianRupee },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Builder Form */}
      <div className="lg:col-span-7 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {modes.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  mode === m.id
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:border-blue-400"
                }`}
              >
                <Icon size={15} />
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
          {mode === "website" && (
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                Website / Landing Page URL
              </label>
              <input
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
              />
            </div>
          )}

          {mode === "whatsapp" && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  WhatsApp Number (with country code)
                </label>
                <input
                  type="text"
                  value={waNumber}
                  onChange={(e) => setWaNumber(e.target.value)}
                  placeholder="917250570798"
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  Pre-filled Message
                </label>
                <textarea
                  rows={2}
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
                />
              </div>
            </div>
          )}

          {mode === "wifi" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  Network Name (SSID)
                </label>
                <input
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  Security Type
                </label>
                <select
                  value={wifiAuth}
                  onChange={(e) => setWifiAuth(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
                >
                  <option value="WPA">WPA / WPA2 / WPA3</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">Open (No Password)</option>
                </select>
              </div>
              {wifiAuth !== "nopass" && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    Wi-Fi Password
                  </label>
                  <input
                    type="text"
                    value={wifiPass}
                    onChange={(e) => setWifiPass(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
                  />
                </div>
              )}
            </div>
          )}

          {mode === "upi" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  UPI ID (VPA)
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@okaxis"
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  Payee / Business Name
                </label>
                <input
                  type="text"
                  value={upiName}
                  onChange={(e) => setUpiName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  Fixed Amount in ₹ (optional)
                </label>
                <input
                  type="number"
                  min="0"
                  value={upiAmount}
                  onChange={(e) => setUpiAmount(e.target.value)}
                  placeholder="Leave blank for open amount"
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
                />
              </div>
            </div>
          )}
        </div>

        {/* Customization */}
        <div className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500">
            QR Customization
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 mb-1">
                QR Color
              </label>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-full h-10 rounded-xl cursor-pointer border border-gray-200 dark:border-white/10"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 mb-1">
                Background
              </label>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-full h-10 rounded-xl cursor-pointer border border-gray-200 dark:border-white/10"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 mb-1">
                Size (px)
              </label>
              <select
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full h-10 px-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-bold"
              >
                <option value={256}>256 × 256</option>
                <option value={320}>320 × 320</option>
                <option value={512}>512 × 512</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 mb-1">
                Error Correction
              </label>
              <select
                value={ecLevel}
                onChange={(e) => setEcLevel(e.target.value as any)}
                className="w-full h-10 px-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-bold"
              >
                <option value="L">L (7%)</option>
                <option value="M">M (15%)</option>
                <option value="Q">Q (25%)</option>
                <option value="H">H (30%)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
              Footer Label Text (printed on PNG)
            </label>
            <input
              type="text"
              value={labelText}
              onChange={(e) => setLabelText(e.target.value)}
              placeholder="e.g. Scan to Pay / Visit Website"
              className="w-full px-4 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Live Preview & Export */}
      <div className="lg:col-span-5 flex flex-col items-center justify-between p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10">
        <div className="text-center w-full">
          <p className="text-xs font-black uppercase tracking-wider text-gray-400 mb-4">
            Live QR Output Preview
          </p>
          <div
            className="inline-flex flex-col items-center p-4 rounded-2xl shadow-lg border border-gray-200 dark:border-white/10"
            style={{ backgroundColor: bgColor }}
          >
            <canvas ref={canvasRef} className="max-w-full h-auto rounded-lg" />
            {labelText.trim() && (
              <p className="mt-2 font-bold text-sm" style={{ color: fgColor }}>
                {labelText}
              </p>
            )}
          </div>
          <p className="mt-3 text-[11px] font-mono text-gray-500 break-all line-clamp-2">
            {payload}
          </p>
        </div>

        <div className="w-full space-y-2.5 mt-6">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 cursor-pointer"
          >
            <Download size={16} />
            {isLicensed ? "Download HD PNG" : "Download Demo PNG"}
          </button>

          <button
            type="button"
            onClick={handleSavePreset}
            className="w-full py-2.5 rounded-xl bg-white dark:bg-white/10 border border-gray-200 dark:border-white/15 text-gray-800 dark:text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLicensed ? <Save size={14} /> : <Lock size={14} />}
            {isLicensed ? "Save QR Preset to Account" : "Save QR Presets (Licensed)"}
          </button>

          {saveMessage && (
            <p className="text-center text-xs text-emerald-600 font-bold">{saveMessage}</p>
          )}
        </div>

        {isLicensed && savedQRs.length > 0 && (
          <div className="w-full mt-5 pt-4 border-t border-gray-200 dark:border-white/10 space-y-2">
            <p className="text-xs font-bold text-gray-500">Saved QR Presets</p>
            <div className="max-h-36 overflow-y-auto space-y-1.5">
              {savedQRs.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-xs p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/10"
                >
                  <span className="truncate font-semibold">{item.label}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteSaved(item.id)}
                    className="text-red-500 p-1 hover:bg-red-500/10 rounded"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
