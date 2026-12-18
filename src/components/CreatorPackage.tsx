"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { creatorPackage as pkg } from "@/data/packages";
import { waLink } from "@/data/news";

const SEEN_KEY = "vm-creator-package-seen";
const HIDE_FOR_MS = 24 * 60 * 60 * 1000; // show the pop-up at most once a day
const DELAY_MS = 500; // shows almost as soon as the page opens

function Price({ size = "lg" }: { size?: "lg" | "md" }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-base text-neutral-500 line-through decoration-neutral-500">{pkg.oldPrice}</span>
        <span className={`tracking-[-0.02em] text-[#C79B63] ${size === "lg" ? "text-3xl sm:text-4xl" : "text-3xl sm:text-4xl"}`}>{pkg.price}</span>
      </div>
      <p className="mt-1 text-[12px] uppercase tracking-[0.18em] text-neutral-400">{pkg.period}</p>
    </div>
  );
}

function Includes({ cols }: { cols?: boolean }) {
  return (
    <ul className={cols ? "grid gap-x-8 gap-y-2.5 sm:grid-cols-2" : "space-y-2.5"}>
      {pkg.includes.map((x) => (
        <li key={x} className="flex gap-3 text-[14px] leading-snug text-neutral-200">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C79B63]/15 text-[#C79B63]">
            <Check className="h-3 w-3" strokeWidth={2.2} />
          </span>
          {x}
        </li>
      ))}
    </ul>
  );
}

function Cta({ full }: { full?: boolean }) {
  return (
    <a
      href={waLink(pkg.whatsappText)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 bg-[#C79B63] px-7 py-3.5 text-sm text-[#171717] transition-colors hover:bg-[#d8ab73] ${full ? "w-full" : ""}`}
    >
      Get the {pkg.name} <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

/** Three reel stills fanned out like phone screens. */
function ReelFan({ compact }: { compact?: boolean }) {
  const [a, b, c] = pkg.images;
  const frame = "absolute overflow-hidden rounded-[18px] border border-white/10 bg-black shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]";
  const w = compact ? "w-[44%]" : "w-[42%]";
  return (
    <div className={`relative mx-auto aspect-[5/4] w-full ${compact ? "max-w-sm" : "max-w-xl"}`}>
      <div className={`${frame} ${w} left-[4%] top-[12%] aspect-[9/16] -rotate-[8deg]`}>
        <img src={a} alt="" className="h-full w-full object-cover opacity-80" loading="lazy" />
      </div>
      <div className={`${frame} ${w} right-[4%] top-[12%] aspect-[9/16] rotate-[8deg]`}>
        <img src={c} alt="" className="h-full w-full object-cover opacity-80" loading="lazy" />
      </div>
      <div className={`${frame} ${w} left-1/2 top-0 z-10 aspect-[9/16] -translate-x-1/2`}>
        <img src={b} alt="Instagram Reel made by Visions Management" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <span className="absolute -bottom-1 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap bg-[#F3EFE7] px-4 py-2 text-[12px] uppercase tracking-[0.16em] text-[#171717]">
        12 Reels / month
      </span>
    </div>
  );
}

/** Section for the Services page. */
export function CreatorPackageSection() {
  return (
    <section className="bg-[#171717] text-[#F3EFE7]">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-10 sm:py-20">
        <div className="grid items-center gap-10 border border-white/10 bg-gradient-to-br from-[#1F1C19] to-[#171717] p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-[#C79B63]">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C79B63]" aria-hidden="true" />
              Featured package
            </span>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <h2 className="text-[2.2rem] leading-[1] tracking-[-0.03em] sm:text-5xl">{pkg.name}</h2>
              <Price />
            </div>
            <div className="mt-7 border-t border-white/10 pt-7">
              <Includes cols />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Cta />
              <p className="text-sm text-neutral-400">{pkg.minimumContract}</p>
            </div>
          </div>
          <div className="hidden lg:col-span-4 lg:block">
            <ReelFan compact />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Site-wide pop-up for the Creator Package, shown once a day after a few seconds. */
export function CreatorPackagePopup() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    let last = 0;
    try {
      last = Number(window.localStorage.getItem(SEEN_KEY) || 0);
    } catch {
      /* storage unavailable: show it */
    }
    // ?promo in the address always shows it (handy for checking the pop-up)
    const forced = new URLSearchParams(window.location.search).has("promo");
    if (!forced && Date.now() - last < HIDE_FOR_MS) return;
    const t = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(t);
  }, [pathname]);

  const close = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(SEEN_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={pkg.name}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative z-10 grid max-h-[92vh] w-full max-w-4xl overflow-y-auto overscroll-contain bg-[#171717] text-[#F3EFE7] md:grid-cols-[1fr_1.1fr]"
            data-lenis-prevent
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-3 top-3 z-30 cursor-pointer p-2 text-neutral-400 transition-colors hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <div className="hidden items-center bg-gradient-to-br from-[#2a241d] to-[#171717] px-6 pb-10 pt-12 md:flex md:px-8">
              <ReelFan compact />
            </div>
            <div className="p-6 sm:p-9">
              <span className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-[#C79B63]">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#C79B63]" aria-hidden="true" />
                Special offer
              </span>
              <h2 className="mt-4 text-[2.1rem] leading-[1] tracking-[-0.03em] sm:text-[2.6rem]">{pkg.name}</h2>
              <div className="mt-5">
                <Price size="md" />
              </div>
              <div className="mt-6 border-t border-white/10 pt-6">
                <Includes />
              </div>
              <p className="mt-6 text-sm text-neutral-400">{pkg.minimumContract}</p>
              <div className="mt-6 space-y-3">
                <Cta full />
                <button type="button" onClick={close} className="w-full cursor-pointer py-1 text-center text-[13px] text-neutral-500 hover:text-white">
                  Maybe later
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
