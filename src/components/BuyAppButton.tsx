"use client";

import { useRef, useState } from "react";
import { Loader2, ShoppingBag } from "lucide-react";

const RAZORPAY_CHECKOUT_SRC = "https://checkout.razorpay.com/v1/checkout.js";
let razorpayScriptPromise: Promise<boolean> | null = null;

function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if ((window as unknown as { Razorpay?: unknown }).Razorpay) {
    return Promise.resolve(true);
  }
  if (razorpayScriptPromise) return razorpayScriptPromise;

  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${RAZORPAY_CHECKOUT_SRC}"]`
  );

  razorpayScriptPromise = new Promise<boolean>((resolve) => {
    if (existing) {
      if ((window as unknown as { Razorpay?: unknown }).Razorpay) {
        resolve(true);
        return;
      }
      existing.addEventListener("load", () => resolve(true), { once: true });
      existing.addEventListener("error", () => {
        razorpayScriptPromise = null;
        resolve(false);
      }, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_CHECKOUT_SRC;
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => {
      razorpayScriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return razorpayScriptPromise;
}

export interface BuyAppSuccessPayload {
  verified: boolean;
  purchaseId: string;
  licenseKey?: string;
  appSlug: string;
  appName: string;
  amount: number;
  paymentId: string;
  orderId: string;
}

interface BuyAppButtonProps {
  slug: string;
  appName: string;
  price: number;
  prefill?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  label?: string;
  className?: string;
  onSuccess?: (result: BuyAppSuccessPayload) => void;
  onError?: (message: string) => void;
}

export default function BuyAppButton({
  slug,
  appName,
  price,
  prefill,
  label,
  className = "py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-60",
  onSuccess,
  onError,
}: BuyAppButtonProps) {
  const [loading, setLoading] = useState(false);
  const lockRef = useRef(false);

  const handleBuy = async () => {
    if (lockRef.current || loading) return;
    lockRef.current = true;
    setLoading(true);

    try {
      const orderRes = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, appId: slug }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.error || "Unable to create Razorpay order.");
      }

      const sdkLoaded = await loadRazorpayCheckoutScript();
      const RazorpayCtor = (window as unknown as {
        Razorpay?: new (opts: Record<string, unknown>) => {
          open: () => void;
          on: (event: string, cb: (resp: unknown) => void) => void;
        };
      }).Razorpay;

      if (!sdkLoaded || !RazorpayCtor) {
        throw new Error(
          "Razorpay Checkout SDK could not load. Please check your internet connection."
        );
      }

      const effectivePrefill = {
        name: prefill?.name || orderData.prefill?.name || "",
        email: prefill?.email || orderData.prefill?.email || "",
        contact: prefill?.phone || orderData.prefill?.contact || "",
      };

      const rzp = new RazorpayCtor({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "Ataur Agency",
        description: `${orderData.appTitle || appName} — Lifetime License`,
        order_id: orderData.orderId || orderData.id,
        prefill: effectivePrefill,
        theme: { color: "#2563eb" },
        modal: {
          ondismiss: () => {
            lockRef.current = false;
            setLoading(false);
          },
        },
        handler: async (rzpResponse: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: rzpResponse.razorpay_order_id,
                razorpay_payment_id: rzpResponse.razorpay_payment_id,
                razorpay_signature: rzpResponse.razorpay_signature,
                appSlug: slug,
                appTitle: orderData.appTitle || appName,
                amount: price,
                userData: {
                  name: effectivePrefill.name || "Ataur Apps Customer",
                  email: effectivePrefill.email || "customer@atauragency.in",
                  phone: effectivePrefill.contact || "Not Provided",
                },
              }),
            });

            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.verified) {
              throw new Error(
                verifyData.error || "Payment verification failed on the server."
              );
            }

            onSuccess?.({
              verified: true,
              purchaseId: String(verifyData.purchaseId || rzpResponse.razorpay_payment_id),
              licenseKey: verifyData.licenseKey,
              appSlug: verifyData.appSlug || slug,
              appName: verifyData.appTitle || appName,
              amount: Number(verifyData.amount || price),
              paymentId: verifyData.paymentId || rzpResponse.razorpay_payment_id,
              orderId: verifyData.orderId || rzpResponse.razorpay_order_id,
            });
          } catch (verifyErr: unknown) {
            const msg =
              verifyErr instanceof Error
                ? verifyErr.message
                : "Payment verification failed.";
            onError?.(msg);
          } finally {
            lockRef.current = false;
            setLoading(false);
          }
        },
      });

      rzp.on("payment.failed", (failResp: unknown) => {
        const desc =
          (failResp as { error?: { description?: string } })?.error?.description ||
          "Payment was declined or failed.";
        onError?.(`Payment failed: ${desc}`);
        lockRef.current = false;
        setLoading(false);
      });

      rzp.open();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Could not start checkout.";
      onError?.(msg);
      lockRef.current = false;
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleBuy}
      className={className}
    >
      {loading ? (
        <>
          <Loader2 size={14} className="animate-spin" /> Processing...
        </>
      ) : (
        <>
          <ShoppingBag size={14} /> {label || `Buy ₹${price}`}
        </>
      )}
    </button>
  );
}
