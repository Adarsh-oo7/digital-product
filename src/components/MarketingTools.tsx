"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import ChatbotAndSocialButtons from "./ChatbotAndSocialButtons";
import ClientCursor from "./ClientCursor";
import WinterSnowDrift from "./WinterSnowDrift";

function isRecruitmentPath(pathname: string | null) {
  return pathname === "/careers" || pathname === "/careers/" || pathname === "/careers.html";
}

/** Keep animated overlays away from the recruitment form, preserving the existing site elsewhere. */
export function SiteDecorations() {
  const pathname = usePathname();
  if (isRecruitmentPath(pathname)) return null;
  return <><ClientCursor /><WinterSnowDrift /></>;
}

/** Recruitment is a personal-data intake route; do not load third-party marketing scripts there. */
export default function MarketingTools() {
  const pathname = usePathname();
  const recruitmentPage = isRecruitmentPath(pathname);

  useEffect(() => {
    if (!recruitmentPage) document.documentElement.dataset.dpsMarketingTools = "loaded";
  }, [recruitmentPage]);

  if (recruitmentPage) return null;

  return (
    <>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-W95558LF2R" strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-W95558LF2R');`}
      </Script>
      <ChatbotAndSocialButtons />
    </>
  );
}
