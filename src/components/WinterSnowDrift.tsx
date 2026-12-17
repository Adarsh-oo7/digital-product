"use client";

import { useEffect, useState } from "react";

export default function WinterSnowDrift() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || window.self !== window.top) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return;

    let mounted = true;
    let idleId: number | undefined;
    let timerId: number | undefined;

    function loadDecoration() {
      if (!mounted || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      void import("@wojcieh/snow-drift")
        .then(() => {
          if (mounted && document.documentElement?.isConnected) setReady(true);
        })
        .catch(() => {
          // Decoration must not affect navigation or enquiries.
        });
    }

    function scheduleDecoration() {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(loadDecoration, { timeout: 3000 });
      } else {
        timerId = window.setTimeout(loadDecoration, 800);
      }
    }

    if (document.readyState === "complete") scheduleDecoration();
    else window.addEventListener("load", scheduleDecoration, { once: true });

    return () => {
      mounted = false;
      window.removeEventListener("load", scheduleDecoration);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  if (!ready) return null;

  return (
    <div aria-hidden="true" suppressHydrationWarning>
      <style>{`
        snow-drift::part(dock),
        snow-drift::part(toggle),
        snow-drift::part(wheel-trigger) {
          display: none !important;
          visibility: hidden !important;
          pointer-events: none !important;
        }
      `}</style>
      <snow-drift
        mode="normal"
        controls="false"
        storage-key="none"
        bury="off"
        max-floor-height="44px"
        surfaces="footer, .snow-surface"
        text-surfaces="h1"
        icicles="true"
        cornices="true"
        snowballs="true"
        birds="true"
        frost="true"
        lights="true"
        santa="on"
        santa-interval="16"
        santa-reindeer="6"
        santa-elves="3"
        santa-gifts="normal"
        santa-speed="normal"
      />
    </div>
  );
}
