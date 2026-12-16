"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/GsapSlideUpText";
import BorderGlow from "@/components/reactbits/BorderGlow";
import { SectionLabel } from "@/components/home/ui";
import { LineReveal } from "@/components/home/motion";
import PreviousProjectModal, { ServicePortfolioData } from "@/components/Modals/PreviousProjectModal";
import { visibleServiceCards, serviceImages, type ServiceCardItem } from "@/data/services";

interface ServicesSectionProps {
  onOpenProjectModal?: (serviceTitle?: string) => void;
}


export default function ServicesSection({ onOpenProjectModal }: ServicesSectionProps) {
  const [docsModalOpen, setDocsModalOpen] = useState<boolean>(false);
  const [selectedPortfolio, setSelectedPortfolio] = useState<ServicePortfolioData | null>(null);
  const [initialProjectIdx, setInitialProjectIdx] = useState<number>(0);

  const cards = visibleServiceCards;
  const solo = cards.length === 1;
  // 5 cards: 3 on top + 2 wide; multiples of 3: rows of 3; otherwise rows of 2
  const span = (idx: number) =>
    cards.length === 5 ? (idx < 3 ? "lg:col-span-2" : "lg:col-span-3") : cards.length % 3 === 0 ? "lg:col-span-2" : "lg:col-span-3";
  const wide = (idx: number) => span(idx) === "lg:col-span-3";

  const handleOpenDocumentation = (card: ServiceCardItem, projectIdx: number = 0) => {
    setSelectedPortfolio({
      serviceTitle: card.title,
      serviceStep: card.step,
      badge: card.badge,
      description: card.desc,
      projects: card.previousProjects,
    });
    setInitialProjectIdx(projectIdx);
    setDocsModalOpen(true);
  };

  return (
    <section id="services" className="bg-[#171717] py-24 text-[#F3EFE7] sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Header */}
        <div className="grid gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel>Services</SectionLabel>
          </div>
          <div className="lg:col-span-5">
            <LineReveal
              as="h2"
              className="text-[2.4rem] leading-[1.05] tracking-[-0.02em] sm:text-6xl"
              segments={[{ t: "Strategic partnership " }, { t: "services", gold: true }]}
            />
          </div>
          <div className="lg:col-span-4 lg:pt-3">
            <LineReveal
              as="p"
              className="text-[15px] leading-relaxed text-neutral-400"
              text="We design, execute, and manage end-to-end strategic partnership programs that unlock new revenue channels and brand presence."
            />
          </div>
        </div>

        {/* Cards grid */}
        <div className={solo ? "mt-14" : "mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6"}>
          {cards.map((card, idx) => (
            <Reveal
              key={card.id}
              delay={(idx % 3) * 0.08}
              className={solo ? "" : `h-full ${span(idx)}`}
            >
              <BorderGlow
                className="h-full"
                backgroundColor="#1C1B19"
                borderRadius={2}
                glowColor="34 46 58"
                colors={["#C79B63", "#E8C48F", "#8A6A3F"]}
                glowRadius={24}
                glowIntensity={0.7}
                edgeSensitivity={30}
                fillOpacity={0.25}
              >
                <article
                  className={
                    solo
                      ? "grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10"
                      : "flex h-full flex-col p-6 sm:p-7"
                  }
                >
                  <div className="overflow-hidden">
                    <img
                      src={serviceImages[card.id % serviceImages.length]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:scale-[1.04] ${
                        solo ? "aspect-[4/3] lg:aspect-auto lg:h-full" : wide(idx) ? "aspect-[16/9]" : "aspect-[4/3]"
                      }`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                  <div className={`${solo ? "" : "mt-6 "}flex items-baseline justify-between gap-4 text-xs text-neutral-500`}>
                    <span>{card.badge.charAt(0) + card.badge.slice(1).toLowerCase()}</span>
                    {!solo && (
                      <span className="tabular-nums">
                        {String(idx + 1).padStart(2, "0")} — {String(cards.length).padStart(2, "0")}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-2xl leading-tight tracking-[-0.01em] sm:text-[1.7rem]">{card.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">{card.desc}</p>

                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-neutral-300">
                    {card.subItems.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-[0.55em] h-px w-3 shrink-0 bg-[#C79B63]" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="mb-7 mt-6 text-sm text-neutral-500">
                    Selected work:{" "}
                    {card.previousProjects.map((p, pIdx) => (
                      <React.Fragment key={p.name}>
                        <button
                          type="button"
                          onClick={() => handleOpenDocumentation(card, pIdx)}
                          className="text-neutral-200 underline decoration-white/25 underline-offset-4 hover:text-[#C79B63] hover:decoration-[#C79B63]"
                        >
                          {p.name}
                        </button>
                        {pIdx < card.previousProjects.length - 1 ? ", " : ""}
                      </React.Fragment>
                    ))}
                  </p>

                  <div className="mt-auto grid grid-cols-2 border-t border-white/10 pt-4 text-sm">
                    <button
                      type="button"
                      onClick={() => handleOpenDocumentation(card, 0)}
                      className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#C79B63]"
                    >
                      Previous project <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenProjectModal?.(card.title)}
                      className="inline-flex items-center justify-end gap-1.5 text-white hover:text-[#C79B63]"
                    >
                      Start project <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  </div>
                </article>
              </BorderGlow>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Editorial Case Study / Documentation Modal */}
      <PreviousProjectModal
        isOpen={docsModalOpen}
        onClose={() => setDocsModalOpen(false)}
        data={selectedPortfolio}
        initialProjectIdx={initialProjectIdx}
        onStartProject={(serviceTitle) => {
          if (onOpenProjectModal) onOpenProjectModal(serviceTitle);
        }}
      />
    </section>
  );
}
