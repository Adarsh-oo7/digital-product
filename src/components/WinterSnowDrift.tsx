"use client";

import { useEffect, useState } from "react";

export default function WinterSnowDrift() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return;

    let mounted = true;
    import("@wojcieh/snow-drift")
      .then(() => {
        if (mounted) setReady(true);
      })
      .catch(() => {
        // Non-blocking decorative enhancement
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (!ready) return null;

  return (
    <div suppressHydrationWarning>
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
