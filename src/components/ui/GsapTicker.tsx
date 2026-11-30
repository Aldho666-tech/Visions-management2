"use client";

import React from "react";

export type TickerItem = string | { name: string; logo?: string; className?: string };

interface TickerProps {
  items: TickerItem[];
  /** pixels per second (approximate) */
  speed?: number;
  direction?: "left" | "right";
  className?: string;
  separatorChar?: string;
  theme?: "dark" | "light";
}

/** CSS-only infinite ticker. No JS animation loop. */
export default function GsapTicker({
  items,
  speed = 60,
  direction = "left",
  className = "",
  separatorChar = "·",
  theme = "dark",
}: TickerProps) {
  const allItems = [...items, ...items];
  const isLight = theme === "light";
  // rough width estimate per item so speed stays similar to before
  const duration = Math.max(20, Math.round((items.length * 170) / speed));

  return (
    <div className={`ticker overflow-hidden w-full ${className}`}>
      <div
        className="ticker-track flex w-max items-center whitespace-nowrap"
        data-direction={direction}
        style={{ ["--ticker-duration" as string]: `${duration}s` } as React.CSSProperties}
      >
        {allItems.map((item, idx) => {
          const isObject = typeof item === "object" && item !== null;
          const name = isObject ? item.name : item;
          const logo = isObject ? item.logo : undefined;
          const hidden = idx >= items.length;

          return (
            <span key={idx} className="inline-flex items-center shrink-0" aria-hidden={hidden || undefined}>
              {logo ? (
                <span className="flex h-12 w-32 sm:w-40 items-center justify-center px-5 sm:px-7">
                  <img
                    src={logo}
                    alt={hidden ? "" : name}
                    loading="lazy"
                    decoding="async"
                    className={`object-contain ${
                      (isObject && item.className) || "max-h-7 sm:max-h-8 max-w-full"
                    } ${isLight ? "brightness-0 opacity-70" : "brightness-0 invert opacity-80"}`}
                  />
                </span>
              ) : (
                <span
                  className={`px-5 sm:px-7 text-sm sm:text-base tracking-[0.12em] uppercase ${
                    isLight ? "text-neutral-700" : "text-neutral-300"
                  }`}
                >
                  {name}
                </span>
              )}
              {separatorChar && !logo && (
                <span className="text-[#C79B63] text-xs">{separatorChar}</span>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}
