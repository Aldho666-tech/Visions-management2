"use client";

import React, { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** seconds; kept small so content never waits long */
  delay?: number;
  /** kept for backwards compatibility, no longer used */
  duration?: number;
  yOffset?: number;
  blur?: boolean;
  as?: "div" | "span";
}

/**
 * Lightweight scroll reveal (IntersectionObserver + CSS transition).
 * Replaces the old GSAP + blur version: no ScrollTrigger per element,
 * no filter blur, plays once.
 */
export default function GsapSlideUpText({ children, className = "", delay = 0, as = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = { transitionDelay: `${Math.min(delay, 0.4)}s` };
  const Tag = as as "div";
  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}
