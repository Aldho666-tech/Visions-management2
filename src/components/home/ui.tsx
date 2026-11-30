"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/* Shared building blocks for the homepage (Elementis-inspired layout, Visions palette). */

export const C = {
  ink: "#171717",
  panel: "#1F1C19",
  sand: "#E9E3D8",
  cream: "#F3EFE7",
  gold: "#C79B63",
};

/** Small section label: gold diamond + text. */
export function SectionLabel({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[13px] tracking-[0.02em] ${
        tone === "light" ? "text-neutral-300" : "text-neutral-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rotate-45 bg-[#C79B63]" aria-hidden="true" />
      {children}
    </span>
  );
}

/** Gold highlighted words inside a large statement. */
export function Gold({ children }: { children: React.ReactNode }) {
  return <span className="text-[#C79B63]">{children}</span>;
}

/** Oversized scrolling line of text with gold separators. */
export function BigMarquee({
  text,
  duration = 38,
  className = "",
}: {
  text: string;
  duration?: number;
  className?: string;
}) {
  const items = Array.from({ length: 6 }, () => text);
  return (
    <div className={`ticker overflow-hidden select-none ${className}`} aria-hidden="true">
      <div
        className="ticker-track flex w-max items-center whitespace-nowrap"
        style={{ ["--ticker-duration" as string]: `${duration}s` } as React.CSSProperties}
      >
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 text-[15vw] leading-none font-light tracking-[-0.04em] sm:px-10 sm:text-[10vw]">
              {t}
            </span>
            <span className="h-3 w-3 rounded-full bg-[#C79B63] sm:h-4 sm:w-4" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Full-width link row with arrow (Elementis-style list link). */
export function LinkRow({
  href,
  onClick,
  index,
  children,
  tone = "light",
}: {
  href?: string;
  onClick?: () => void;
  index?: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const cls = `group flex w-full items-center justify-between gap-6 border-b py-5 text-left transition-colors ${
    tone === "light"
      ? "border-white/15 text-neutral-100 hover:text-[#C79B63]"
      : "border-[#171717]/15 text-[#171717] hover:text-[#9A7442]"
  }`;
  const inner = (
    <>
      <span className="flex items-baseline gap-6 sm:gap-10">
        {index && <span className="w-6 text-xs tabular-nums opacity-60">{index}</span>}
        <span className="text-lg sm:text-xl">{children}</span>
      </span>
      <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  if (href) {
    const external = href.startsWith("mailto:") || href.startsWith("http");
    return external ? (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
