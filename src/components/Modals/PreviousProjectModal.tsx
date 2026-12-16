"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { clientProjects } from "@/data/projects";

export interface PreviousProjectItem {
  name: string;
  category: string;
  logo: string;
  tag: string;
  summary: string;
  scope: string[];
}

export interface ServicePortfolioData {
  serviceTitle: string;
  serviceStep: string;
  badge: string;
  description: string;
  projects: PreviousProjectItem[];
}

interface PreviousProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ServicePortfolioData | null;
  initialProjectIdx?: number;
  onStartProject?: (serviceTitle: string) => void;
}

/** Photos for a client, taken from the Selected Projects data. */
function photosFor(name: string): string[] {
  const client = clientProjects.find((c) => c.name.toLowerCase() === name.toLowerCase());
  if (!client) return [];
  return client.media
    .map((m) => (m.type === "image" ? m.src : m.type === "video" ? m.poster : ""))
    .filter(Boolean)
    .slice(0, 4);
}

export default function PreviousProjectModal({
  isOpen,
  onClose,
  data,
  initialProjectIdx = 0,
  onStartProject,
}: PreviousProjectModalProps) {
  const [mounted, setMounted] = useState<boolean>(false);
  const [activeIdx, setActiveIdx] = useState<number>(initialProjectIdx);
  const [photoIdx, setPhotoIdx] = useState<number>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (initialProjectIdx >= 0 && data?.projects && initialProjectIdx < data.projects.length) {
      setActiveIdx(initialProjectIdx);
    } else {
      setActiveIdx(0);
    }
  }, [initialProjectIdx, data]);

  useEffect(() => {
    setPhotoIdx(0);
  }, [activeIdx, data]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!mounted || !data || !data.projects || data.projects.length === 0) return null;

  const project = data.projects[activeIdx] || data.projects[0];
  const photos = photosFor(project.name);
  const photo = photos[photoIdx] ?? photos[0];

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${data.serviceTitle}: previous projects`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden bg-[#171717] text-[#F3EFE7] md:grid md:grid-cols-[5fr_6fr]"
          >
            {/* Photo */}
            <div className="relative h-[28vh] shrink-0 overflow-hidden bg-[#0f0f0f] md:aspect-auto md:h-full md:min-h-[560px]">
              {photo ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={photo}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                    className="absolute inset-0"
                  >
                    <Image src={photo} alt={project.name} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-16">
                  <div className="relative h-24 w-40">
                    <Image src={project.logo} alt={project.name} fill className="object-contain brightness-0 invert opacity-80" />
                  </div>
                </div>
              )}

              {photos.length > 1 && (
                <div className="absolute inset-x-0 bottom-0 flex gap-1.5 bg-gradient-to-t from-black/60 to-transparent p-4 pt-10">
                  {photos.map((p, i) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPhotoIdx(i)}
                      aria-label={`Show photo ${i + 1}`}
                      className="group h-6 flex-1 cursor-pointer"
                    >
                      <span
                        className={`block h-px w-full transition-colors ${
                          i === photoIdx ? "bg-white" : "bg-white/35 group-hover:bg-white/70"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Text */}
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-6 px-6 pt-6 sm:px-10 sm:pt-9">
                <span className="inline-flex items-center gap-3 text-[13px] text-neutral-400">
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#C79B63]" aria-hidden="true" />
                  {data.serviceTitle}
                  <span className="tabular-nums text-neutral-600">{data.serviceStep}</span>
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="-mr-2 -mt-2 cursor-pointer p-2 text-neutral-400 transition-colors hover:text-white"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              {data.projects.length > 1 && (
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-b border-white/10 px-6 sm:px-10">
                  {data.projects.map((proj, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <button
                        key={proj.name}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`-mb-px cursor-pointer border-b pb-3 text-sm transition-colors ${
                          active
                            ? "border-[#C79B63] text-white"
                            : "border-transparent text-neutral-500 hover:text-neutral-200"
                        }`}
                      >
                        <span className="mr-2 tabular-nums text-xs text-neutral-600">{String(idx + 1).padStart(2, "0")}</span>
                        {proj.name}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 sm:px-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative h-10 w-10 shrink-0">
                        <Image src={project.logo} alt="" fill className="object-contain brightness-0 invert opacity-90" />
                      </div>
                      <p className="text-[13px] leading-snug text-neutral-500">
                        {project.category}
                        <br />
                        <span className="text-[#C79B63]">{project.tag}</span>
                      </p>
                    </div>

                    <h2 className="mt-6 text-3xl leading-[1.05] tracking-[-0.02em] sm:text-[2.6rem]">{project.name}</h2>

                    <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-neutral-300">{project.summary}</p>

                    <p className="mt-8 text-[13px] text-neutral-500">What we did</p>
                    <ul className="mt-3 border-t border-white/10">
                      {project.scope.map((item) => (
                        <li key={item} className="flex gap-3 border-b border-white/10 py-2.5 text-sm text-neutral-200">
                          <span className="mt-[0.6em] h-px w-3 shrink-0 bg-[#C79B63]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4 text-[13px] sm:px-10">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer text-neutral-400 transition-colors hover:text-white"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartProject?.(data.serviceTitle);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-white transition-colors hover:text-[#C79B63]"
                >
                  Start a project <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
