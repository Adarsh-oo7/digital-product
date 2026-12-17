import type React from "react";

type SnowDriftProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLElement> & {
    mode?: "normal" | "blizzard" | "light" | "off";
    lang?: string;
    "flake-style"?: "mixed" | "crystals" | "soft" | "dots";
    surfaces?: string;
    "text-surfaces"?: string;
    controls?: string;
    "controls-position"?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
    floor?: string;
    bury?: "blizzard" | "always" | "off";
    "max-floor-height"?: string;
    icicles?: string;
    cornices?: string;
    snowballs?: string;
    santa?: string;
    "santa-reindeer"?: string | number;
    "santa-elves"?: string | number;
  },
  HTMLElement
>;

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "snow-drift": SnowDriftProps;
    }
  }
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "snow-drift": SnowDriftProps;
    }
  }
}
