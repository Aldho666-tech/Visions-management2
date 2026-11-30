"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export interface NewsArticle {
  title: string;
  category: string;
  date: string;
  author: string;
  image: string;
  excerpt: string;
  content: string[];
}

interface NewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  article: NewsArticle | null;
}

export default function NewsModal({ isOpen, onClose, article }: NewsModalProps) {
  if (!isOpen || !article) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto sm:items-center sm:p-6" data-lenis-prevent>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0F0F0E]/90"
        />

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative z-10 w-full max-w-3xl bg-[#F3EFE7] text-[#171717]"
        >
          <div className="flex items-center justify-between border-b border-[#171717]/12 px-6 py-4 sm:px-10">
            <span className="text-[11px] tracking-[0.12em] text-[#9A7442]">{article.category}</span>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/20 hover:border-[#171717]"
              aria-label="Close News Modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[85vh] overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
            <h2 className="text-[2rem] leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem]">{article.title}</h2>
            <p className="mt-5 text-[11px] tracking-[0.12em] text-neutral-500">
              {article.date} · {article.author}
            </p>

            <img src={article.image} alt={article.title} className="mt-8 aspect-[16/9] w-full object-cover" />

            <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-neutral-700 sm:text-base">
              {article.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-[#171717]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[11px] tracking-[0.12em] text-neutral-500">VISIONS MANAGEMENT PRESS OFFICE</span>
              <button
                onClick={onClose}
                className="bg-[#171717] px-7 py-3 text-xs tracking-[0.12em] text-white transition-colors hover:bg-[#C79B63] hover:text-[#171717]"
              >
                CLOSE ARTICLE
              </button>
            </div>
          </div>
        </motion.article>
      </div>
    </AnimatePresence>
  );
}
