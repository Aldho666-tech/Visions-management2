"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import NewsModal, { NewsArticle } from "@/components/Modals/NewsModal";
import { SectionLabel } from "@/components/home/ui";
import { LineReveal, RowReveal } from "@/components/home/motion";

export default function NewsSection() {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const newsArticles: NewsArticle[] = [
    {
      title: "Visions Management Expands Luxury Creator Roster Across Southeast Asia",
      category: "AGENCY NEWS",
      date: "JULY 18, 2026",
      author: "EDITORIAL TEAM",
      image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=65&w=1100",
      excerpt:
        "Announcing our Q3 2026 strategic talent expansion, welcoming 35+ high-fashion, lifestyle, and luxury commercial creators to our exclusive management roster.",
      content: [
        "Visions Management is proud to announce our official expansion across key fashion capitals in Southeast Asia, including Jakarta, Singapore, and Bangkok. This strategic milestone introduces 35 new elite creators specializing in luxury fashion editorial, haute horlogerie, and high-end beauty activations.",
        "Through our proprietary creator intelligence platform and dedicated talent management division, Visions Management provides seamless brand representation, high-production commercial studio support, and empirical ROI tracking for global luxury clients.",
        "'Our mission has always been to elevate creator storytelling into a respected, high-revenue art form,' said the Managing Director of Visions Management. 'This expansion allows us to serve multinational houses with unprecedented regional depth.'"
      ],
    },
    {
      title: "Vogue & Visions Co-Host High-Fashion Digital Creator Summit 2026",
      category: "PRESS FEATURE",
      date: "JUNE 24, 2026",
      author: "PRESS OFFICE",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=65&w=1100",
      excerpt:
        "An exclusive private gathering in SCBD Jakarta uniting global brand directors, creative producers, and top 1% fashion influencers.",
      content: [
        "The inaugural Vogue x Visions Creator Summit took place at SCBD Jakarta, bringing together over 120 leading brand executives, luxury creative directors, and premier digital talent.",
        "Keynotes focused on the evolution of luxury creator marketing, algorithmic content performance, and the integration of cinematic commercial production into social-first campaigns.",
        "Attendees experienced private runway viewings, live panel discussions, and exclusive networking sessions designed to architect high-impact 2027 digital marketing roadmaps."
      ],
    },
    {
      title: "Digital Marketing Excellence Award: Best Influencer Campaign 2025",
      category: "AWARDS & HONORS",
      date: "MAY 12, 2026",
      author: "INDUSTRY REPORT",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=65&w=1100",
      excerpt:
        "Visions Management recognized for breaking engagement records with Chanel's high-fashion digital launch campaign.",
      content: [
        "Visions Management has been awarded 'Best Influencer Activation Campaign' at the Regional Digital Marketing Excellence Awards 2025.",
        "The award recognizes our multi-tiered creator campaign for Chanel Beauté, which achieved over 18 million organic impressions, a 340% increase in brand sentiment, and record conversion rates across Southeast Asian e-commerce flagships.",
        "Our data-backed curation model ensured that every participating creator perfectly embodied the brand's heritage while driving measurable retail outcome."
      ],
    },
  ];

  return (
    <section id="news" className="bg-[#F3EFE7] py-24 text-[#171717] sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Header */}
        <div className="grid gap-10 border-b border-[#171717]/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel tone="dark">Insights &amp; announcements</SectionLabel>
          </div>
          <div className="lg:col-span-5">
            <LineReveal
              as="h2"
              className="text-[2.4rem] leading-[1.05] tracking-[-0.02em] sm:text-6xl"
              segments={[{ t: "News & " }, { t: "Press", gold: true }]}
            />
          </div>
          <div className="lg:col-span-4 lg:pt-3">
            <LineReveal
              as="p"
              className="text-[15px] leading-relaxed text-neutral-600"
              text="Stay updated with our agency milestones, industry reports, luxury creator awards, and upcoming high-fashion summits."
            />
          </div>
        </div>

        {/* Articles as editorial rows */}
        <ol>
          {newsArticles.map((article) => (
            <li key={article.title}>
              <RowReveal className="border-b border-[#171717]/15">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="group grid w-full gap-6 py-10 text-left lg:grid-cols-12 lg:gap-10"
                >
                  <div data-part className="text-[11px] tracking-[0.12em] text-neutral-500 lg:col-span-2">
                    <p>{article.date}</p>
                    <p className="mt-1 text-[#9A7442]">{article.category}</p>
                  </div>

                  <div data-part className="lg:col-span-5">
                    <h3 className="text-2xl leading-snug tracking-[-0.01em] transition-colors group-hover:text-[#9A7442] sm:text-[1.75rem]">
                      {article.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-neutral-600">{article.excerpt}</p>
                    <p className="mt-6 inline-flex items-center gap-2 text-sm">
                      <span className="border-b border-[#171717]/30 pb-0.5 group-hover:border-[#9A7442] group-hover:text-[#9A7442]">
                        Read article
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </p>
                    <p className="mt-3 text-[11px] tracking-[0.12em] text-neutral-500">{article.author}</p>
                  </div>

                  <div data-part className="overflow-hidden lg:col-span-5">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </button>
              </RowReveal>
            </li>
          ))}
        </ol>
      </div>

      <NewsModal
        isOpen={Boolean(selectedArticle)}
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </section>
  );
}
