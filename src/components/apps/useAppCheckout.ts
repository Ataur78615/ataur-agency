"use client";

import { useState } from "react";

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export interface CheckoutResult {
  licenseKey: string;
  appSlug: string;
  appName: string;
  amount: number;
  paymentId: string;
  orderId: string;
}

export function useAppCheckout() {
  const [processingSlug, setProcessingSlug] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const startCheckout = async (params: {
    appSlug: string;
    onRequireAuth: () => void;
    onSuccess: (result: CheckoutResult) => void;
  }) => {
    setCheckoutError(null);
    setProcessingSlug(params.appSlug);

    try {
      const orderRes = await fetch("/api/apps/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appSlug: params.appSlug }),
      });

      if (orderRes.status === 401) {
        setProcessingSlug(null);
        params.onRequireAuth();
        return;
      }

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.error || "Unable to create Razorpay order.");
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !(window as any).Razorpay) {
        throw new Error(
          "Razorpay Checkout SDK could not load. Please check your internet connection."
        );
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Ataur Agency Apps",
        description: `Lifetime License — ${orderData.appName}`,
        order_id: orderData.orderId,
        prefill: orderData.prefill,
        theme: { color: "#2563eb" },
        modal: {
          ondismiss: async () => {
            setProcessingSlug(null);
          },
        },
        handler: async (rzpResponse: any) => {
          try {
            const verifyRes = await fetch("/api/apps/checkout/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: rzpResponse.razorpay_order_id,
                razorpay_payment_id: rzpResponse.razorpay_payment_id,
                razorpay_signature: rzpResponse.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.verified) {
              throw new Error(
                verifyData.error ||
                  "Server-side payment signature verification failed."
              );
            }

            params.onSuccess({
              licenseKey: verifyData.license.licenseKey,
              appSlug: verifyData.purchase.appSlug,
              appName: verifyData.purchase.appName,
              amount: verifyData.purchase.amount,
              paymentId: verifyData.purchase.razorpayPaymentId,
              orderId: verifyData.purchase.razorpayOrderId,
            });
          } catch (err: any) {
            setCheckoutError(err.message || "Payment verification failed.");
          } finally {
            setProcessingSlug(null);
          }
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", async (failResp: any) => {
        const reason =
          failResp?.error?.description || "Payment declined or failed";
        setCheckoutError(`Payment failed: ${reason}`);
        setProcessingSlug(null);
        await fetch("/api/apps/checkout/mark-failed", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: orderData.orderId,
            reason,
          }),
        }).catch(() => {});
      });

      rzp.open();
    } catch (err: any) {
      setCheckoutError(err.message || "Checkout failed.");
      setProcessingSlug(null);
    }
  };

  return {
    startCheckout,
    processingSlug,
    checkoutError,
    clearCheckoutError: () => setCheckoutError(null),
  };
}
