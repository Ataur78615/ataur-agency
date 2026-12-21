"use client";

import { useEffect, useState } from "react";
import { Download, Smartphone, CheckCircle2, Info, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

interface PWAInstallButtonProps {
  appName: string;
  compact?: boolean;
}

export default function PWAInstallButton({
  appName,
  compact = false,
}: PWAInstallButtonProps) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check real standalone mode reported by the browser
    const standaloneMatch =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;

    if (standaloneMatch) {
      setIsInstalled(true);
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .catch((err) => console.warn("Service worker registration skipped:", err));
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      // Only mark installed when browser explicitly confirms installation
      setIsInstalled(true);
      setDeferredPrompt(null);
      setStatusMessage(`${appName} installed! Launch it from your home screen.`);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [appName]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setStatusMessage("Browser accepted install prompt. Finishing setup...");
      } else {
        setStatusMessage("Installation cancelled. You can install anytime.");
      }
      setDeferredPrompt(null);
    } else {
      setShowInstructions(true);
    }
  };

  if (isInstalled) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold">
        <CheckCircle2 size={14} />
        Installed App
      </span>
    );
  }

  return (
    <>
      <div className="inline-flex flex-col items-start gap-1">
        <button
          type="button"
          onClick={handleInstallClick}
          className={
            compact
              ? "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-blue-600 hover:text-white text-gray-800 dark:text-gray-200 text-xs font-bold transition-all cursor-pointer"
              : "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-white/10 border border-gray-200 dark:border-white/15 hover:border-blue-500 text-gray-800 dark:text-white text-sm font-bold transition-all shadow-sm cursor-pointer"
          }
        >
          {deferredPrompt ? <Download size={15} /> : <Smartphone size={15} />}
          {deferredPrompt ? `Install ${appName}` : "Install / Add to Home Screen"}
        </button>
        {statusMessage && (
          <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">
            {statusMessage}
          </p>
        )}
      </div>

      {showInstructions && (
        <div
          className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowInstructions(false)}
        >
          <div
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl max-w-md w-full p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowInstructions(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500"
              aria-label="Close install instructions"
            >
              <X size={18} />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Info size={22} />
              </div>
              <div>
                <h3 className="font-black text-gray-900 dark:text-white text-lg">
                  Install {appName}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Progressive Web App (PWA) Setup
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
              <div className="p-3 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
                <p className="font-bold text-gray-900 dark:text-white mb-1">
                  Android (Chrome / Edge):
                </p>
                <p className="text-xs leading-relaxed">
                  Tap the browser menu (⋮) in the top-right corner and select{" "}
                  <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
                <p className="font-bold text-gray-900 dark:text-white mb-1">
                  iPhone / iPad (Safari):
                </p>
                <p className="text-xs leading-relaxed">
                  Tap the <strong>Share</strong> icon at the bottom of Safari, scroll down, and tap{" "}
                  <strong>Add to Home Screen</strong>.
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
                <p className="font-bold text-gray-900 dark:text-white mb-1">
                  Desktop (Chrome / Edge):
                </p>
                <p className="text-xs leading-relaxed">
                  Click the <strong>Install</strong> icon in the address bar on the right (requires HTTPS or localhost).
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowInstructions(false)}
              className="mt-5 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
