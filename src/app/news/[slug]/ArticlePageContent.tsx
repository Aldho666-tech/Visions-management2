"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Footer from "@/components/Footer";
import ProjectModal from "@/components/Modals/ProjectModal";
import TalentModal from "@/components/Modals/TalentModal";
import CustomCursor from "@/components/ui/CustomCursor";
import { articles, waLink } from "@/data/news";

export default function ArticlePageContent({ slug }: { slug: string }) {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [talentModalOpen, setTalentModalOpen] = useState(false);
  const article = articles.find((a) => a.slug === slug)!;

  return (
    <SmoothScroll>
      <main className="min-h-screen bg-[#F8F7F4] text-[#171717]">
        <CustomCursor />
        <Navbar
          onOpenProjectModal={() => setProjectModalOpen(true)}
          onOpenTalentModal={() => setTalentModalOpen(true)}
        />

        <article className="pb-20 sm:pb-28">
          <header className="bg-[#171717] pb-28 pt-32 text-[#F3EFE7] sm:pb-40 sm:pt-44">
            <div className="mx-auto max-w-3xl px-5 sm:px-8">
              <Link href="/news" className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white">
                <ArrowLeft className="h-4 w-4" /> News &amp; Events
              </Link>
              <div className="mt-10">
                <span className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-[#C79B63]">
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#C79B63]" aria-hidden="true" />
                  {article.category}
                </span>
              </div>
              <h1 className="mt-4 text-[2.4rem] leading-[1.05] tracking-[-0.02em] sm:text-6xl">{article.title}</h1>
            </div>
          </header>

          <figure className="mx-auto -mt-16 max-w-5xl px-5 sm:-mt-24 sm:px-8">
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-200">
              <img src={article.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-neutral-500">{article.imageCredit}</figcaption>
          </figure>

          <div className="mx-auto mt-12 max-w-2xl px-5 sm:mt-16 sm:px-8">
            {article.body.map((block, i) =>
              block.type === "h2" ? (
                <h2 key={i} className="mt-12 text-2xl leading-snug tracking-[-0.01em] sm:text-[1.75rem]">
                  {block.text}
                </h2>
              ) : (
                <p key={i} className="mt-5 text-[17px] leading-[1.75] text-neutral-700">
                  {block.text}
                </p>
              )
            )}

            <div className="mt-14 flex flex-col gap-4 border-t border-black/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[15px] text-neutral-600">Interested in becoming our partner?</p>
              <a
                href={waLink("Hi Visions Management, I'm interested in becoming a partner.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#171717] px-6 py-3.5 text-sm text-white transition-colors hover:bg-[#9A7442]"
              >
                Message us on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </article>

        <Footer
          onOpenProjectModal={() => setProjectModalOpen(true)}
          onOpenTalentModal={() => setTalentModalOpen(true)}
        />

        <ProjectModal isOpen={projectModalOpen} onClose={() => setProjectModalOpen(false)} />
        <TalentModal isOpen={talentModalOpen} onClose={() => setTalentModalOpen(false)} />
      </main>
    </SmoothScroll>
  );
}
