"use client";

import React, { useMemo } from "react";
import LogoLoop, { type LogoItem } from "@/components/reactbits/LogoLoop";

export interface PartnerLogo {
  name: string;
  logo: string;
  /** per-logo size tweaks, e.g. "max-h-7 sm:max-h-8 max-w-[95px]" */
  className?: string;
}

interface PartnerLogoLoopProps {
  logos: PartnerLogo[];
  direction?: "left" | "right";
  speed?: number;
  theme?: "dark" | "light";
  className?: string;
}

/** Running partner logos, built on the React Bits LogoLoop component. */
export default function PartnerLogoLoop({
  logos,
  direction = "left",
  speed = 60,
  theme = "dark",
  className = "",
}: PartnerLogoLoopProps) {
  const items: LogoItem[] = useMemo(
    () =>
      logos.map((l) => ({
        title: l.name,
        ariaLabel: l.name,
        node: (
          <span className="flex h-10 w-28 items-center justify-center sm:h-12 sm:w-40">
            {/* every logo gets the same box, so they read at an equal size */}
            <img
              src={l.logo}
              alt={l.name}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={`max-h-full max-w-full object-contain transition-opacity duration-300 ${
                theme === "light"
                  ? "brightness-0 opacity-80 hover:opacity-100"
                  : "brightness-0 invert opacity-90 hover:opacity-100"
              }`}
            />
          </span>
        ),
      })),
    [logos, theme]
  );

  return (
    <LogoLoop
      logos={items}
      speed={speed}
      direction={direction}
      logoHeight={48}
      gap={48}
      pauseOnHover
      fadeOut
      fadeOutWidth={0.1}
      draggable
      ariaLabel="Partner logos"
      className={className}
    />
  );
}
