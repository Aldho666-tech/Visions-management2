"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ParallaxFlowSection from "@/components/ui/ParallaxFlowSection";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
// import NewsSection from "@/components/sections/NewsSection";
import CtaSection from "@/components/sections/CtaSection";
import Footer from "@/components/Footer";
import ProjectModal from "@/components/Modals/ProjectModal";
import TalentModal from "@/components/Modals/TalentModal";
import CustomCursor from "@/components/ui/CustomCursor";

export default function NewsPageContent() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [talentModalOpen, setTalentModalOpen] = useState(false);

  const sections = [
    {
      id: "hero-banner",
      bgClassName: "bg-[#171717]",
      noPadding: true,
      component: (
        <PageHeroBanner
          category="INSIGHTS & UPDATES"
          title="Agency"
          highlightTitle="News"
          subtitle="The latest announcements, partnership highlights, and updates from Visions Management."
          imageUrl="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1920"
        />
      ),
    },
    {
      id: "news-section",
      bgClassName: "bg-[#F8F7F4]",
      // No articles yet: show "Coming soon". Swap back to <NewsSection /> when news is ready.
      component: (
        <section className="mx-auto flex min-h-[50vh] max-w-[1360px] flex-col items-start justify-center px-5 py-24 sm:px-10 sm:py-32">
          <span className="flex items-center gap-3 text-xs text-neutral-500">
            <span className="h-px w-8 bg-[#C79B63]" />
            News
          </span>
          <h2 className="mt-6 text-[2.6rem] leading-[1.05] tracking-[-0.02em] text-[#171717] sm:text-6xl">
            Coming <span className="text-[#9A7442]">soon</span>
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-neutral-600">
            We&apos;re preparing our first stories and partnership highlights. Check back soon.
          </p>
        </section>
      ),
    },
    {
      id: "contact",
      bgClassName: "bg-[#171717]",
      noPadding: true,
      component: (
        <Footer
          onOpenProjectModal={() => setProjectModalOpen(true)}
          onOpenTalentModal={() => setTalentModalOpen(true)}
        />
      ),
    },
  ];

  return (
    <SmoothScroll>
      <main className="min-h-screen bg-[#171717] text-[#171717]">
        <CustomCursor />
        <Navbar
          onOpenProjectModal={() => setProjectModalOpen(true)}
          onOpenTalentModal={() => setTalentModalOpen(true)}
        />

        <div className="relative w-full">
          {sections.map((sec) => (
            <ParallaxFlowSection
              key={sec.id}
              id={sec.id}
              bgClassName={sec.bgClassName}
              noPadding={sec.noPadding}
            >
              {sec.component}
            </ParallaxFlowSection>
          ))}
        </div>

        <ProjectModal
          isOpen={projectModalOpen}
          onClose={() => setProjectModalOpen(false)}
        />
        <TalentModal
          isOpen={talentModalOpen}
          onClose={() => setTalentModalOpen(false)}
        />
      </main>
    </SmoothScroll>
  );
}
