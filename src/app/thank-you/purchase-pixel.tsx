"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

type PurchasePixelProps = {
  orderId?: string;
  total: number;
  productName: string;
  quantity: number;
};

export default function PurchasePixel({ orderId, total, productName, quantity }: PurchasePixelProps) {
  useEffect(() => {
    if (!orderId || total <= 0 || typeof window.fbq !== "function") return;

    const storageKey = `meta-purchase-${orderId}`;
    if (window.sessionStorage.getItem(storageKey)) return;

    window.fbq(
      "track",
      "Purchase",
      {
        value: total,
        currency: "NPR",
        content_name: productName,
        content_type: "product",
        content_ids: [productName],
        num_items: quantity,
      },
      { eventID: orderId },
    );
    window.sessionStorage.setItem(storageKey, "1");
  }, [orderId, productName, quantity, total]);

  return null;
}
