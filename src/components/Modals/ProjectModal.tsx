"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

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

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-hidden font-heading">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-2xl max-h-[92vh] sm:max-h-[88vh] flex flex-col bg-[#1D2622] text-[#F8F7F4] border border-[#C79B63]/30 rounded-2xl sm:rounded-3xl shadow-2xl z-10 overflow-hidden"
          >
            {/* Header / Close Button Bar */}
            <div className="px-6 sm:px-8 pt-6 pb-2 flex items-center justify-between shrink-0">
              <div className="flex items-center space-x-2 text-[#C79B63] text-xs font-semibold uppercase tracking-widest font-mono">
                <Sparkles className="w-4 h-4" />
                <span>Start Your Campaign</span>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-1 flex-1 overflow-y-auto overscroll-contain">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-12 text-center flex flex-col items-center justify-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[#C79B63]/20 flex items-center justify-center text-[#C79B63] mb-2">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8F7F4]">
                    Project Inquiry Received!
                  </h3>
                  <p className="text-neutral-400 max-w-md text-sm sm:text-base leading-relaxed">
                    Thank you, <span className="text-[#C79B63] font-medium">{formData.name}</span>. Our strategist team at Visions Management will review your project requirements for <span className="text-white font-medium">{formData.company || "your brand"}</span> and contact you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="mt-6 px-8 py-3 bg-[#C79B63] text-[#171717] font-semibold text-sm rounded-full hover:bg-[#d8ab73] transition-all transform hover:scale-105 cursor-pointer"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                <div>
                  <h2 className="text-xl sm:text-2xl font-light uppercase text-[#F8F7F4] tracking-tight mb-1.5">
                    Let&apos;s Build Something Remarkable
                  </h2>
                  <p className="text-neutral-400 text-xs sm:text-sm mb-5 leading-relaxed font-light">
                    Tell us about your brand vision, target creators, and project scope.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-neutral-300 mb-1.5 font-medium font-mono">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Alex Morgan"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-[#171717]/80 border border-[#D8D8D8]/20 rounded-xl px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder-neutral-500 focus:outline-none focus:border-[#C79B63] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-neutral-300 mb-1.5 font-medium font-mono">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="alex@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-[#171717]/80 border border-[#D8D8D8]/20 rounded-xl px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder-neutral-500 focus:outline-none focus:border-[#C79B63] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-neutral-300 mb-1.5 font-medium font-mono">
                        Company / Brand Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Balisabi"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full bg-[#171717]/80 border border-[#D8D8D8]/20 rounded-xl px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder-neutral-500 focus:outline-none focus:border-[#C79B63] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-neutral-300 mb-1.5 font-medium font-mono">
                        How Can We Support You?
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-[#171717]/80 border border-[#D8D8D8]/20 rounded-xl px-3.5 py-2.5 text-sm text-[#F8F7F4] focus:outline-none focus:border-[#C79B63] transition-colors"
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
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-neutral-300 mb-1.5 font-medium font-mono">
                        Project Details / Brief
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about campaign goals, key deliverables, target launch date..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-[#171717]/80 border border-[#D8D8D8]/20 rounded-xl px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder-neutral-500 focus:outline-none focus:border-[#C79B63] transition-colors resize-none"
                      ></textarea>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full bg-[#C79B63] hover:bg-[#d8ab73] text-[#171717] font-bold text-xs font-mono tracking-wider uppercase py-3.5 rounded-xl transition-all flex items-center justify-center space-x-2 group cursor-pointer shadow-lg hover:shadow-[0_10px_20px_rgba(199,155,99,0.3)]"
                      >
                        <span>Submit Project Brief</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
