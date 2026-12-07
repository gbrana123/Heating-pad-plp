"use client";

import Script from "next/script";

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
  if (!orderId || total <= 0) return null;

  const safeOrderId = JSON.stringify(orderId);
  const safeProductName = JSON.stringify(productName);

  return (
    <Script id="meta-pixel-purchase" strategy="afterInteractive">
      {`(function(){
var key='meta-purchase-${safeOrderId}';
if(sessionStorage.getItem(key))return;
var send=function(){
if(typeof window.fbq!=='function'){setTimeout(send,100);return;}
window.fbq('track','Purchase',{value:${total},currency:'NPR',content_name:${safeProductName},content_type:'product',content_ids:[${safeProductName}],num_items:${quantity}},{eventID:${safeOrderId}});
sessionStorage.setItem(key,'1');
};
send();
})();`}
    </Script>
  );
}
