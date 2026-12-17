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
      <snow-drift
        mode="light"
        bury="off"
        max-floor-height="44px"
        surfaces="footer, .snow-surface"
        text-surfaces="h1"
        controls="radial"
        controls-position="bottom-left"
        icicles="true"
        cornices="true"
        snowballs="true"
      />
    </div>
  );
}
