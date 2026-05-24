"use client";

import Script from "next/script";
import { useEffect } from "react";

function useUTMCapture() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const utmKeys = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "gclid",
      "fbclid",
    ];

    const captured: Record<string, string> = {};
    let hasUTM = false;

    for (const key of utmKeys) {
      const value = params.get(key);
      if (value) {
        captured[key] = value;
        hasUTM = true;
      }
    }

    if (hasUTM) {
      sessionStorage.setItem("utm_params", JSON.stringify(captured));
      sessionStorage.setItem("landing_page", window.location.pathname);
      sessionStorage.setItem("landing_time", new Date().toISOString());
    }
  }, []);
}

function GoogleAdsTracking() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}

function MetaPixelTracking() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  if (!pixelId) return null;

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${pixelId}');
        fbq('track', 'PageView');
      `}
    </Script>
  );
}

export function TrackingScripts() {
  useUTMCapture();

  return (
    <>
      <GoogleAdsTracking />
      <MetaPixelTracking />
    </>
  );
}
