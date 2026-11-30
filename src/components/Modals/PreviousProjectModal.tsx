"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowRight } from "lucide-react";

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

export default function PreviousProjectModal({
  isOpen,
  onClose,
  data,
  initialProjectIdx = 0,
  onStartProject,
}: PreviousProjectModalProps) {
  const [mounted, setMounted] = useState<boolean>(false);
  const [activeIdx, setActiveIdx] = useState<number>(initialProjectIdx);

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

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!mounted || !data || !data.projects || data.projects.length === 0) return null;

  const currentProject = data.projects[activeIdx] || data.projects[0];

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-hidden font-heading">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0d0d0d]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.05 }}
            className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#161616] text-[#F8F7F4] border border-white/10 rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] z-10 overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-white/10 shrink-0 bg-[#161616] relative">
              <button
                type="button"
                onClick={onClose}
                className="absolute top-5 right-5 sm:right-7 p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C79B63] mb-1 font-medium">
                SERVICE PORTFOLIO &middot; {data.serviceStep}
              </div>

              <h2 className="text-xl sm:text-2xl font-light uppercase tracking-tight text-white">
                {data.serviceTitle}
              </h2>

              {/* Project Selector Tabs */}
              {data.projects.length > 1 && (
                <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/5">
                  {data.projects.map((proj, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                          isActive
                            ? "bg-[#C79B63] text-[#171717] font-semibold shadow-sm"
                            : "bg-white/5 text-neutral-400 hover:text-white border border-white/10"
                        }`}
                      >
                        {proj.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Scrollable Body */}
            <div className="px-6 sm:px-8 py-5 space-y-5 flex-1 overflow-y-auto overscroll-contain">
              {/* Partner Header */}
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="w-14 h-14 rounded-lg bg-[#111111] border border-white/10 p-2 flex items-center justify-center shrink-0">
                  <div className="relative w-full h-full">
                    <Image
                      src={currentProject.logo}
                      alt={currentProject.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-light uppercase tracking-tight text-white">
                    {currentProject.name}
                  </h3>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">
                    {currentProject.category}
                  </p>
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-[#C79B63] mt-1.5">
                    {currentProject.tag}
                  </span>
                </div>
              </div>

              {/* Collaboration Overview */}
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 block mb-2 font-medium">
                  ABOUT THE COLLABORATION
                </span>
                <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                  {currentProject.summary}
                </p>
              </div>

              {/* Key Deliverables */}
              <div className="pt-4 border-t border-white/5">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 block mb-3 font-medium">
                  KEY DELIVERABLES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentProject.scope.map((item, i) => (
                    <div key={i} className="flex items-start space-x-2 text-xs font-light text-neutral-300">
                      <Check className="w-3.5 h-3.5 text-[#C79B63] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-white/10 bg-[#161616] flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (onStartProject) onStartProject(data.serviceTitle);
                }}
                className="px-5 py-2.5 rounded-full bg-[#C79B63] hover:bg-[#d8ab73] text-[#171717] text-xs font-mono uppercase tracking-wider font-semibold transition-all flex items-center space-x-2 cursor-pointer shadow-sm"
              >
                <span>Start Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
