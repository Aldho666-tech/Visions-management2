"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* LineReveal: text is split into real lines; each line slides up     */
/* from behind its own mask, scrubbed by scroll (reverses on the way   */
/* back), like the Elementis headings.                                 */
/* ------------------------------------------------------------------ */

export type Segment = { t: string; gold?: boolean };

interface LineRevealProps {
  as?: "h1" | "h2" | "h3" | "p" | "div";
  text?: string;
  segments?: Segment[];
  className?: string;
  /** width of an empty indent before the first word, e.g. "12%" */
  indent?: string;
  /** where the reveal starts/ends relative to the viewport */
  start?: string;
  end?: string;
}

type Word = { w: string; gold?: boolean; indent?: boolean };

export function LineReveal({
  as = "div",
  text,
  segments,
  className = "",
  indent,
  start = "top 86%",
  end = "top 48%",
}: LineRevealProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const [lines, setLines] = useState<number[][] | null>(null);

  const segs: Segment[] = segments ?? [{ t: text ?? "" }];
  const words: Word[] = [];
  if (indent) words.push({ w: "", indent: true });
  segs.forEach((s) =>
    s.t
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => words.push({ w, gold: s.gold }))
  );
  const plain = segs.map((s) => s.t).join("");

  // 1) measure word positions and group them into lines
  useIsoLayoutEffect(() => {
    if (lines) return;
    const root = rootRef.current;
    if (!root) return;
    const raf = requestAnimationFrame(() => {
      const els = Array.from(root.querySelectorAll<HTMLElement>("[data-w]"));
      const groups: number[][] = [];
      let lastTop = -Infinity;
      els.forEach((el, i) => {
        const top = el.offsetTop;
        if (Math.abs(top - lastTop) > 4) {
          groups.push([]);
          lastTop = top;
        }
        groups[groups.length - 1].push(i);
      });
      setLines(groups);
    });
    return () => cancelAnimationFrame(raf);
  }, [lines, plain]);

  // 2) re-split when the width changes
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === "undefined") return;
    let w = root.offsetWidth;
    const ro = new ResizeObserver(() => {
      if (Math.abs(root.offsetWidth - w) > 2) {
        w = root.offsetWidth;
        setLines(null);
      }
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // 3) scrubbed animation once lines exist
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !lines || reduced()) return;
    const inners = root.querySelectorAll<HTMLElement>("[data-line]");
    const ctx = gsap.context(() => {
      // Time-based, eased reveal that plays when the text enters the view
      // (and rewinds when scrolling back above it). Smooth at any scroll speed.
      gsap.set(inners, { yPercent: 105, opacity: 0 });
      gsap.to(inners, {
        yPercent: 0,
        opacity: 1,
        duration: 1.05,
        ease: "power3.out",
        stagger: 0.085,
        scrollTrigger: { trigger: root, start, toggleActions: "play none none reverse" },
      });
    }, root);
    return () => ctx.revert();
  }, [lines, start, end]);

  const renderWord = (word: Word, i: number) =>
    word.indent ? (
      <span key={i} data-w className="inline-block" style={{ width: indent }} aria-hidden="true" />
    ) : (
      <React.Fragment key={i}>
        <span data-w className={`inline-block ${word.gold ? "text-[#C79B63]" : ""}`}>
          {word.w}
        </span>{" "}
      </React.Fragment>
    );

  const Tag = as as "div";
  return (
    <Tag ref={rootRef as React.Ref<HTMLDivElement>} className={className} aria-label={plain}>
      <span aria-hidden="true">
        {lines
          ? lines.map((idxs, li) => (
              <span key={li} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <span data-line className="block will-change-transform">
                  {idxs.map((i) => renderWord(words[i], i))}
                </span>
              </span>
            ))
          : words.map(renderWord)}
      </span>
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* ParallaxImage: photo is slightly enlarged and drifts against the    */
/* scroll inside its frame.                                            */
/* ------------------------------------------------------------------ */

export function ParallaxImage({
  src,
  alt = "",
  className = "",
  amount = 10,
  scale = 1.2,
}: {
  src: string;
  alt?: string;
  /** classes for the frame (size / aspect / position) */
  className?: string;
  /** drift in % of the image height */
  amount?: number;
  scale?: number;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useIsoLayoutEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img || reduced()) return;
    // never drift further than the enlargement covers, so no edge ever shows
    const safe = Math.min(amount, ((scale - 1) / 2) * 100 * 0.85);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -safe, scale },
        {
          yPercent: safe,
          scale,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, frame);
    return () => ctx.revert();
  }, [amount, scale]);

  return (
    <div ref={frameRef} className={`overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover will-change-transform"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* VelocityMarquee: oversized text that drifts slowly and speeds up    */
/* (and follows the direction) while the page is being scrolled.       */
/* ------------------------------------------------------------------ */

export function VelocityMarquee({ text, baseSpeed = 40 }: { text: string; baseSpeed?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    const calm = reduced();
    let x = 0;
    let dir = -1;
    let boost = 0;
    let lastY = window.scrollY;
    let last = performance.now();
    let raf = 0;
    let visible = false;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (Math.abs(dy) > 0.5) {
        dir = dy > 0 ? -1 : 1;
        boost = Math.min(1400, boost + Math.abs(dy) * 6);
      }
      boost *= Math.exp(-dt / 0.35);
      const half = track.scrollWidth / 2;
      x += dir * (baseSpeed + boost) * dt;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      if (visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !calm) {
        last = performance.now();
        lastY = window.scrollY;
        raf = requestAnimationFrame(tick);
      }
      if (!visible) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(wrap);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [baseSpeed]);

  const items = Array.from({ length: 4 }, () => text);
  return (
    <div ref={wrapRef} className="overflow-hidden select-none" aria-hidden="true">
      <div ref={trackRef} className="flex w-max items-center whitespace-nowrap will-change-transform">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="px-4 text-[9vw] leading-none font-light tracking-[-0.03em] sm:px-7 sm:text-[5vw]">
              {t}
            </span>
            <span className="h-2 w-2 rounded-full bg-[#C79B63] sm:h-2.5 sm:w-2.5" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* StripeImage: background revealed by horizontal strips (blinds).     */
/* ------------------------------------------------------------------ */

export function StripeImage({
  src,
  shown,
  strips = 10,
  z = 0,
}: {
  src: string;
  shown: boolean;
  strips?: number;
  z?: number;
}) {
  return (
    <div className="pointer-events-none absolute inset-0" style={{ zIndex: z }} aria-hidden="true">
      {Array.from({ length: strips }, (_, k) => (
        <div
          key={k}
          className="absolute inset-x-0 overflow-hidden transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
          style={{
            top: `${(k * 100) / strips}%`,
            height: `${100 / strips + 0.2}%`,
            clipPath: shown ? "inset(0% 0% 0% 0%)" : k % 2 ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)",
            transitionDelay: `${(shown ? k : strips - 1 - k) * 45}ms`,
          }}
        >
          <div
            className="absolute inset-x-0 bg-cover bg-center"
            style={{
              top: `${-k * 100}%`,
              height: `${strips * 100}%`,
              backgroundImage: `url("${src}")`,
            }}
          />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* RowReveal: a list row whose top rule draws from the left, then its  */
/* content rises in. Scrubbed, so rows appear one by one as you scroll */
/* ------------------------------------------------------------------ */

export function RowReveal({
  children,
  className = "",
  lineClassName = "bg-[#171717]/15",
}: {
  children: React.ReactNode;
  className?: string;
  lineClassName?: string;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const row = rowRef.current;
    if (!row || reduced()) return;
    const line = row.querySelector<HTMLElement>("[data-rule]");
    const parts = row.querySelectorAll<HTMLElement>("[data-part]");
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: row, start: "top 88%", end: "top 58%", scrub: true },
      });
      if (line) tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 0.5 }, 0);
      tl.fromTo(
        parts,
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, ease: "none", duration: 0.5, stagger: 0.12 },
        0.2
      );
    }, row);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rowRef} className={`relative ${className}`}>
      <span data-rule aria-hidden="true" className={`absolute inset-x-0 top-0 h-px origin-left ${lineClassName}`} />
      {children}
    </div>
  );
}
