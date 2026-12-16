"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { SectionLabel } from "@/components/home/ui";
import { LineReveal, RowReveal } from "@/components/home/motion";
import { clientProjects, type ClientProject, type ProjectMedia } from "@/data/projects";

type Open = { client: ClientProject; index: number } | null;

/** Only real files open in the lightbox; dummy tiles are skipped. */
const realMedia = (c: ClientProject) => c.media.filter((m) => m.type !== "placeholder");
const realIndex = (c: ClientProject, i: number) => (realMedia(c) as ProjectMedia[]).indexOf(c.media[i]);

/** Horizontal strip with arrow buttons + edge fades, so desktop users can see there is more. */
function WorkStrip({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      setCanLeft(el.scrollLeft > 4);
      setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 1);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    el.addEventListener("load", update, true); // lazy images change the width
    window.addEventListener("resize", update);
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      el.removeEventListener("load", update, true);
      window.removeEventListener("resize", update);
      ro.disconnect();
    };
  }, []);

  const go = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#171717]/85 text-white backdrop-blur-sm transition-colors hover:border-[#C79B63] hover:bg-[#C79B63] hover:text-[#171717] sm:flex";

  return (
    <div className="relative">
      <div
        ref={ref}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:snap-none sm:gap-4 sm:px-0"
      >
        {children}
      </div>
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-[#171717] to-transparent transition-opacity duration-300 sm:block ${
          canLeft ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 right-0 hidden w-20 bg-gradient-to-l from-[#171717] to-transparent transition-opacity duration-300 sm:block ${
          canRight ? "opacity-100" : "opacity-0"
        }`}
      />
      {canLeft && (
        <button type="button" onClick={() => go(-1)} className={`${arrow} left-3`} aria-label="Scroll left">
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}
      {canRight && (
        <button type="button" onClick={() => go(1)} className={`${arrow} right-3`} aria-label="Scroll right">
          <ChevronRight className="h-5 w-5" />
        </button>
      )}
      {/* phone: swipe hint + progress */}
      {(canLeft || canRight) && (
        <div className="mt-4 flex items-center gap-3 sm:hidden" aria-hidden>
          <div className="relative h-px flex-1 bg-white/15">
            <span
              className="absolute inset-y-0 left-0 bg-[#C79B63] transition-[width] duration-150"
              style={{ width: `${Math.max(12, progress * 100)}%` }}
            />
          </div>
          <span className="inline-flex items-center gap-1 text-[12px] text-neutral-500">
            Swipe <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>
      )}
    </div>
  );
}

export default function PreviousProjectsSection() {
  const [filter, setFilter] = useState<string>("All");
  const [open, setOpen] = useState<Open>(null);
  const touchX = useRef<number | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    clientProjects.forEach((c) => c.categories.forEach((x) => set.add(x)));
    return ["All", ...Array.from(set)];
  }, []);

  const shown = filter === "All" ? clientProjects : clientProjects.filter((c) => c.categories.includes(filter));

  // keyboard: Esc closes, arrows step through a client's files
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      const n = realMedia(open.client).length;
      if (e.key === "ArrowRight") setOpen({ ...open, index: (open.index + 1) % n });
      if (e.key === "ArrowLeft") setOpen({ ...open, index: (open.index - 1 + n) % n });
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const current = open ? realMedia(open.client)[open.index] : null;

  return (
    <section id="previous-projects" className="bg-[#171717] py-24 text-[#F3EFE7] sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Header */}
        <div className="grid gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel>Selected projects</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <LineReveal
              as="h2"
              className="text-[2.4rem] leading-[1.05] tracking-[-0.02em] sm:text-6xl"
              segments={[{ t: "Selected " }, { t: "Projects", gold: true }]}
            />
          </div>
        </div>

        {/* Category filter */}
        <div className="no-scrollbar -mx-5 mt-8 flex gap-x-6 overflow-x-auto whitespace-nowrap px-5 sm:mx-0 sm:flex-wrap sm:gap-x-7 sm:gap-y-3 sm:overflow-visible sm:px-0" role="tablist" aria-label="Filter by category">
          {categories.map((c) => {
            const on = filter === c;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(c)}
                className={`relative shrink-0 pb-2 text-sm transition-colors ${on ? "text-white" : "text-neutral-500 hover:text-neutral-200"}`}
              >
                {c}
                <span
                  className={`absolute inset-x-0 bottom-0 h-px origin-left bg-[#C79B63] transition-transform duration-500 ${
                    on ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* One row per client */}
        <ol className="mt-6">
          {shown.map((client, ci) => (
            <li key={client.name}>
              <RowReveal className="grid gap-6 py-8 sm:gap-8 sm:py-10 lg:grid-cols-12 lg:gap-10" lineClassName="bg-white/15">
                {/* client info */}
                <div data-part className="min-w-0 lg:col-span-4">
                  <span className="text-xs tabular-nums text-[#C79B63]">{String(ci + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4">
                    <span className="sr-only">{client.name}</span>
                    <img
                      src={client.logo}
                      alt=""
                      loading="lazy"
                      className="h-14 w-auto max-w-[220px] object-contain object-left brightness-0 invert sm:h-16"
                    />
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {client.categories.map((cat) => (
                      <li
                        key={cat}
                        className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                          cat === filter ? "border-[#C79B63] text-[#C79B63]" : "border-white/15 text-neutral-400"
                        }`}
                      >
                        {cat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* work strip */}
                <div data-part className="min-w-0 lg:col-span-8">
                  {client.media.length > 0 ? (
                    <WorkStrip>
                      {client.media.map((m, i) => {
                        const landscape = m.shape === "landscape";
                        if (m.type === "placeholder") {
                          return (
                            <div
                              key={`${m.label}-${i}`}
                              className={`relative flex shrink-0 flex-col justify-between overflow-hidden border border-white/10 bg-gradient-to-br from-[#24211D] to-[#1A1917] p-3 sm:p-4 ${
                                landscape ? "snap-start aspect-[16/10] w-[76vw] sm:h-72 sm:w-auto" : "snap-start aspect-[4/5] w-[50vw] sm:h-72 sm:w-auto"
                              }`}
                              aria-label={`${client.name}: ${m.label} (coming soon)`}
                            >
                              <span className="self-start rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-neutral-500">
                                DUMMY
                              </span>
                              <img
                                src={client.logo}
                                alt=""
                                loading="lazy"
                                className="mx-auto max-h-12 max-w-[60%] object-contain brightness-0 invert opacity-25"
                              />
                              <span className="flex items-center gap-2 text-xs text-neutral-400 sm:text-sm">
                                {m.kind === "video" && <Play className="h-3.5 w-3.5 fill-current" />}
                                {m.label}
                              </span>
                            </div>
                          );
                        }
                        return (
                          <button
                            key={m.src}
                            type="button"
                            onClick={() => setOpen({ client, index: realIndex(client, i) })}
                            className={`group relative shrink-0 overflow-hidden bg-black ${
                              landscape ? "snap-start aspect-[16/10] w-[76vw] sm:h-72 sm:w-auto" : "snap-start aspect-[4/5] w-[50vw] sm:h-72 sm:w-auto"
                            }`}
                            aria-label={`Open ${client.name} work ${i + 1}`}
                          >
                            <img
                              src={m.type === "video" ? m.poster : m.src}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.05]"
                            />
                            {m.type === "video" && (
                              <span className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 text-white transition-colors group-hover:border-[#C79B63] group-hover:bg-[#C79B63] group-hover:text-[#171717]">
                                <Play className="h-3.5 w-3.5 translate-x-px fill-current" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </WorkStrip>
                  ) : (
                    <div className="flex h-40 items-center justify-center border border-dashed border-white/15 sm:h-72">
                      <img
                        src={client.logo}
                        alt={client.name}
                        loading="lazy"
                        className="max-h-20 max-w-[55%] object-contain brightness-0 invert opacity-60"
                      />
                    </div>
                  )}
                </div>
              </RowReveal>
            </li>
          ))}
        </ol>
      </div>

      {/* Lightbox */}
      {open && current && (
        <div
          className="fixed inset-0 z-[120] flex flex-col bg-[#0F0F0E]/97"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
          data-lenis-prevent
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-10" onClick={(e) => e.stopPropagation()}>
            <div>
              <p className="text-xs text-neutral-500">{open.client.categories.join(" · ")}</p>
              <h4 className="mt-1 text-lg">{open.client.name}</h4>
            </div>
            <div className="flex items-center gap-5">
              <span className="hidden text-xs tabular-nums text-neutral-500 sm:inline">
                {String(open.index + 1).padStart(2, "0")} / {String(realMedia(open.client).length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:border-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20 sm:pb-8"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const start = touchX.current;
              touchX.current = null;
              const n = realMedia(open.client).length;
              if (start === null || n < 2) return;
              const dx = e.changedTouches[0].clientX - start;
              if (Math.abs(dx) < 50) return;
              setOpen({ ...open, index: (open.index + (dx < 0 ? 1 : -1) + n) % n });
            }}
          >
            {realMedia(open.client).length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setOpen({ ...open, index: (open.index - 1 + realMedia(open.client).length) % realMedia(open.client).length })
                }
                className="absolute left-4 hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:border-white sm:flex sm:left-8"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {current.type === "video" ? (
              <video key={current.src} src={current.src} poster={current.poster} controls autoPlay playsInline className="max-h-full max-w-full object-contain" />
            ) : (
              <img key={current.src} src={current.src} alt={open.client.name} className="max-h-full max-w-full object-contain" />
            )}
            {realMedia(open.client).length > 1 && (
              <button
                type="button"
                onClick={() => setOpen({ ...open, index: (open.index + 1) % realMedia(open.client).length })}
                className="absolute right-4 hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:border-white sm:flex sm:right-8"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* phone: prev / count / next */}
          {realMedia(open.client).length > 1 && (
            <div className="flex items-center justify-between px-5 pb-6 sm:hidden" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() =>
                  setOpen({ ...open, index: (open.index - 1 + realMedia(open.client).length) % realMedia(open.client).length })
                }
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-xs tabular-nums text-neutral-400">
                {String(open.index + 1).padStart(2, "0")} / {String(realMedia(open.client).length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setOpen({ ...open, index: (open.index + 1) % realMedia(open.client).length })}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
