"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowRight, ChevronDown } from "lucide-react";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function ProjectModal({ isOpen, onClose, initialService }: ProjectModalProps) {
  const [mounted, setMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: initialService || "Partnership Strategy",
    message: "",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService, isOpen]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // reset after close
    }, 500);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  if (!mounted) return null;

  const field =
    "peer w-full border-0 border-b border-[#171717]/25 bg-transparent px-0 py-1.5 text-[16px] sm:py-2 sm:text-[15px] text-[#171717] placeholder:text-neutral-400 transition-colors focus:border-[#9A7442] focus:outline-none focus:ring-0";
  const label = "block text-[11px] text-neutral-500 sm:text-xs";

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6" data-lenis-prevent>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-[#0F0F0E]/85"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 28 }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden bg-[#E9E3D8] text-[#171717] sm:h-[min(88dvh,760px)] sm:max-h-none lg:grid lg:grid-cols-[2fr_3fr] lg:grid-rows-[minmax(0,1fr)]"
          >
            {/* Photo side (desktop) */}
            <div className="relative hidden lg:block">
              <img
                src="/images/intro-akua.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <img src="/logo-vm.svg" alt="" className="absolute bottom-8 left-8 h-9 w-auto" />
            </div>

            {/* Form side */}
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pb-6 pt-4 sm:px-10 sm:pb-9 sm:pt-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-3 text-xs text-neutral-600 sm:text-[13px]">
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#C79B63]" aria-hidden="true" />
                  Start Your Campaign
                </span>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/15 transition-colors hover:border-[#171717] sm:h-10 sm:w-10"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                  className="flex flex-1 flex-col justify-center py-16"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#9A7442] text-[#9A7442]">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="mt-8 text-[2rem] leading-[1.1] tracking-[-0.02em] sm:text-[2.4rem]">
                    Project Inquiry Received!
                  </h3>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-neutral-600">
                    Thank you, <span className="text-[#9A7442]">{formData.name}</span>. Our strategist team at Visions Management will review your project requirements for <span className="text-[#171717]">{formData.company || "your brand"}</span> and contact you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="mt-10 inline-flex w-fit items-center gap-2 bg-[#171717] px-8 py-3.5 text-sm text-white transition-colors hover:bg-[#C79B63] hover:text-[#171717]"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="mt-4 text-[1.5rem] leading-[1.1] tracking-[-0.02em] sm:mt-6 sm:text-[2.2rem]">
                    Let&apos;s Build Something Remarkable
                  </h2>
                  <p className="mt-2 max-w-md text-[13px] leading-relaxed text-neutral-600 sm:mt-2.5 sm:text-[15px]">
                    Tell us about your brand vision, target creators, and project scope.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-5 space-y-4 sm:mt-7 sm:space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8">
                      <label className="block">
                        <span className={label}>Your Name *</span>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Alex Morgan"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={field}
                        />
                      </label>
                      <label className="block">
                        <span className={label}>Email Address *</span>
                        <input
                          type="email"
                          required
                          placeholder="alex@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={field}
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className={label}>Company / Brand Name</span>
                      <input
                        type="text"
                        placeholder="e.g. Balisabi"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className={field}
                      />
                    </label>

                    <label className="block">
                      <span className={label}>How Can We Support You?</span>
                      <span className="relative block">
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className={`${field} cursor-pointer appearance-none pr-8`}
                        >
                          <option value="Partnership Strategy">Partnership Strategy</option>
                        <option value="Partnership Development">Partnership Development</option>
                        <option value="Activation & Management">Activation & Management</option>
                        <option value="Digital Presence">Digital Presence</option>
                        <option value="Multi-Channel Network">Multi-Channel Network</option>
                        <option value="Opportunity Mapping">Opportunity Mapping</option>
                        <option value="Collaboration Planning">Collaboration Planning</option>
                        <option value="Partnership Roadmap">Partnership Roadmap</option>
                        <option value="Partner Sourcing & Vetting">Partner Sourcing & Vetting</option>
                        <option value="Business Matchmaking">Business Matchmaking</option>
                        <option value="Terms Negotiation">Terms Negotiation</option>
                        <option value="Social Media Architecture">Social Media Architecture</option>
                        <option value="Digital Brand Positioning">Digital Brand Positioning</option>
                        <option value="Content & Campaign Distribution">Content & Campaign Distribution</option>
                        <option value="Community Partnerships">Community Partnerships</option>
                        <option value="Partnership Activation">Partnership Activation</option>
                        <option value="Partnership Management">Partnership Management</option>
                        <option value="Partnership Performance Review">Partnership Performance Review</option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                      </span>
                    </label>

                    <label className="block">
                      <span className={label}>Project Details / Brief</span>
                      <textarea
                        rows={3}
                        placeholder="Tell us about campaign goals, key deliverables, target launch date..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`${field} resize-none`}
                      ></textarea>
                    </label>

                    <div className="sticky bottom-0 -mx-5 -mb-6 bg-[#E9E3D8] px-5 pb-5 pt-3 sm:-mx-10 sm:-mb-9 sm:px-10 sm:pb-8">
                    <button
                      type="submit"
                      className="group flex w-full items-center justify-between bg-[#171717] px-5 py-3.5 text-sm sm:px-6 sm:py-4 text-white transition-colors hover:bg-[#C79B63] hover:text-[#171717]"
                    >
                      <span>Submit Project Brief</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
