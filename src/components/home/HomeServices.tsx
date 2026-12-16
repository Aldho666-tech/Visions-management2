"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import PreviousProjectModal, { ServicePortfolioData } from "@/components/Modals/PreviousProjectModal";
import BorderGlow from "@/components/reactbits/BorderGlow";
import { visibleServiceCards, type ServiceCardItem } from "@/data/services";
import { SectionLabel } from "./ui";
import { StripeImage } from "./motion";

/* One full-screen photo + one card image per service. */
const media = [
  // Branding: The Bowl's own colours and collateral (logo painted on the skate floor)
  { bg: "/images/svc-bg-the-bowl.jpg", card: "/images/card-the-bowl-wall.jpg" },
  { bg: "/images/svc-bg-2.jpg", card: "/images/card-partnership-membumi.jpg" },
  { bg: "/images/svc-bg-3.jpg", card: "/images/intro-forketta.jpg" },
  {
    bg: "https://images.unsplash.com/photo-1596483941348-cb6d15e0fd60?auto=format&fit=crop&q=70&w=1920",
    card: "/images/card-forketta-1.jpg",
  },
  {
    bg: "https://images.unsplash.com/photo-1596483941348-cb6d15e0fd60?auto=format&fit=crop&q=70&w=1920",
    card: "/images/card-forketta-1.jpg",
  },
];

interface HomeServicesProps {
  onOpenProjectModal?: (serviceTitle?: string) => void;
}

function ServiceCard({
  card,
  num,
  total,
  onProjects,
  onStart,
}: {
  card: ServiceCardItem;
  num: number;
  total: number;
  onProjects: (projectIdx: number) => void;
  onStart: () => void;
}) {
  const img = media[card.id % media.length].card;
  return (
    <BorderGlow
      backgroundColor="#E9E3D8"
      borderRadius={2}
      glowColor="34 46 58"
      colors={["#C79B63", "#E8C48F", "#8A6A3F"]}
      glowRadius={24}
      glowIntensity={0.7}
      edgeSensitivity={30}
      fillOpacity={0.25}
      className="w-full"
    >
      <div className="flex flex-col px-7 pb-6 pt-6 text-[#171717] sm:px-9">
        <span className="text-center text-[11px] tabular-nums tracking-[0.14em] text-neutral-500">
          {total > 1 ? `${String(num).padStart(2, "0")} — ${String(total).padStart(2, "0")}` : card.badge.charAt(0) + card.badge.slice(1).toLowerCase()}
        </span>

        <h3 className="mt-4 text-center text-[1.7rem] leading-[1.1] tracking-[-0.02em]">{card.title}</h3>

        <img
          src={img}
          alt=""
          loading="lazy"
          decoding="async"
          className="mt-6 aspect-[4/3] w-full object-cover [@media(max-height:820px)]:aspect-[16/9]"
        />

        <p className="mt-6 text-center text-[14px] leading-relaxed text-neutral-700">{card.desc}</p>

        <div className="mt-7 grid grid-cols-2 border-t border-[#171717]/12 pt-4 text-[13px]">
          <button
            type="button"
            onClick={() => onProjects(0)}
            className="inline-flex items-center gap-1.5 text-neutral-700 transition-colors hover:text-[#9A7442]"
          >
            Previous project <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center justify-end gap-1.5 text-[#171717] transition-colors hover:text-[#9A7442]"
          >
            Start project <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </BorderGlow>
  );
}

/** Desktop: ONE fixed frame; only the content inside changes, in sequence. */
function ServiceStack({
  cards,
  active,
  onProjects,
  onStart,
}: {
  cards: ServiceCardItem[];
  active: number;
  onProjects: (card: ServiceCardItem, projectIdx: number) => void;
  onStart: (card: ServiceCardItem) => void;
}) {
  const total = cards.length;
  // enter: staggered and eased; leave: quick, no delay
  const part = (i: number, k: number) => {
    const on = i === active;
    return {
      className: `block transition-[opacity,transform] ${
        on ? "duration-[800ms] opacity-100 translate-y-0" : "duration-[350ms] opacity-0"
      } ease-[cubic-bezier(0.2,0.7,0.2,1)] ${!on ? (i < active ? "-translate-y-3" : "translate-y-4") : ""}`,
      style: { transitionDelay: on ? `${180 + k * 70}ms` : "0ms" },
    };
  };

  return (
    <BorderGlow
      backgroundColor="#E9E3D8"
      borderRadius={2}
      glowColor="34 46 58"
      colors={["#C79B63", "#E8C48F", "#8A6A3F"]}
      glowRadius={24}
      glowIntensity={0.7}
      edgeSensitivity={30}
      fillOpacity={0.25}
      className="w-full"
    >
      {/* all contents share one grid cell, so the frame never changes size */}
      <div className="grid px-7 pb-6 pt-6 text-[#171717] sm:px-9">
        {cards.map((card, i) => {
          const on = i === active;
          const img = media[card.id % media.length].card;
          return (
            <div
              key={card.id}
              style={{ gridArea: "1 / 1" }}
              aria-hidden={!on}
              className={`flex flex-col ${on ? "" : "pointer-events-none"}`}
            >
              <span {...part(i, 0)}>
                <span className="block text-center text-[11px] tabular-nums tracking-[0.14em] text-neutral-500">
                  {total > 1 ? `${String(cards.indexOf(card) + 1).padStart(2, "0")} — ${String(total).padStart(2, "0")}` : card.badge.charAt(0) + card.badge.slice(1).toLowerCase()}
                </span>
              </span>

              <h3 {...part(i, 1)}>
                <span className="mt-4 block text-center text-[1.7rem] leading-[1.1] tracking-[-0.02em]">{card.title}</span>
              </h3>

              <div className="mt-6 overflow-hidden">
                <img
                  src={img}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-[clip-path,transform,opacity] ease-[cubic-bezier(0.65,0,0.35,1)] [@media(max-height:820px)]:aspect-[16/9]"
                  style={{
                    clipPath: on ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                    transform: on ? "scale(1)" : "scale(1.08)",
                    opacity: on ? 1 : 0,
                    transitionDuration: on ? "900ms" : "300ms",
                    transitionDelay: on ? "260ms" : "0ms",
                  }}
                />
              </div>

              <p {...part(i, 3)}>
                <span className="mt-6 block text-center text-[14px] leading-relaxed text-neutral-700">{card.desc}</span>
              </p>

              <div {...part(i, 4)}>
                <div className="mt-7 grid grid-cols-2 border-t border-[#171717]/12 pt-4 text-[13px]">
                  <button
                    type="button"
                    tabIndex={on ? 0 : -1}
                    onClick={() => onProjects(card, 0)}
                    className="inline-flex items-center gap-1.5 text-neutral-700 transition-colors hover:text-[#9A7442]"
                  >
                    Previous project <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    tabIndex={on ? 0 : -1}
                    onClick={() => onStart(card)}
                    className="inline-flex items-center justify-end gap-1.5 text-[#171717] transition-colors hover:text-[#9A7442]"
                  >
                    Start project <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </BorderGlow>
  );
}

export default function HomeServices({ onOpenProjectModal }: HomeServicesProps) {
  const cards = visibleServiceCards;
  const n = cards.length;
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const [docsOpen, setDocsOpen] = useState(false);
  const [portfolio, setPortfolio] = useState<ServicePortfolioData | null>(null);
  const [projectIdx, setProjectIdx] = useState(0);

  const openDocs = (card: ServiceCardItem, idx: number) => {
    setPortfolio({
      serviceTitle: card.title,
      serviceStep: card.step,
      badge: card.badge,
      description: card.desc,
      projects: card.previousProjects,
    });
    setProjectIdx(idx);
    setDocsOpen(true);
  };

  // Scroll progress through the pinned area decides which card is shown.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const travel = el.offsetHeight - window.innerHeight;
      if (travel <= 0) return;
      const p = Math.min(Math.max(-r.top / travel, 0), 0.9999);
      const i = Math.floor(p * n);
      setActive((prev) => (prev === i ? prev : i));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [n]);

  const jumpTo = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const travel = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (travel * (i + 0.5)) / n, behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop: pinned, cards change while scrolling */}
      <section
        id="services"
        ref={sectionRef}
        className="relative hidden bg-[#171717] md:block"
        style={{ height: `${n * 90 + 10}vh` }}
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          {/* backgrounds: each new photo opens over the previous one in strips */}
          {cards.map((c, i) => (
            <StripeImage key={c.id} src={media[c.id % media.length].bg} shown={i === 0 || i <= active} z={i} />
          ))}
          <div
            className={`absolute inset-0 z-[6] bg-gradient-to-b from-black/60 via-black/50 to-black/65 transition-opacity duration-700 ${
              active === 0 ? "opacity-0" : "opacity-100"
            }`}
          />

          {/* left: label + service index */}
          <div className="absolute left-8 top-1/2 z-10 hidden -translate-y-1/2 lg:block xl:left-12">
            <SectionLabel>Services</SectionLabel>
            <ol className="mt-8 space-y-2.5">
              {cards.map((c, i) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(i)}
                    className={`flex items-center gap-3 text-left text-sm transition-colors ${
                      i === active ? "text-white" : "text-white/45 hover:text-white/80"
                    }`}
                  >
                    <span
                      className={`h-px transition-all duration-500 ${
                        i === active ? "w-8 bg-[#C79B63]" : "w-3 bg-white/40"
                      }`}
                    />
                    {c.title}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          {/* right hint */}
          {n > 1 && (
            <div className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 text-sm text-white/80 lg:block xl:right-12">
              ( Keep scrolling )
            </div>
          )}

          {/* cards */}
          <div className="relative z-10 flex h-full items-center justify-center px-6 pt-16">
            <div className="relative w-full max-w-[400px]">
              <ServiceStack
                cards={cards}
                active={active}
                onProjects={(card, idx) => openDocs(card, idx)}
                onStart={(card) => onOpenProjectModal?.(card.title)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile: simple stack of the same cards */}
      <section id="services-mobile" className="bg-[#171717] px-5 py-20 text-[#F3EFE7] md:hidden">
        <SectionLabel>Services</SectionLabel>
        <h2 className="mt-6 text-[2.2rem] leading-[1.1] tracking-[-0.02em]">
          Strategic partnership <span className="text-[#C79B63]">services</span>
        </h2>
        <div className="mt-10 space-y-6">
          {cards.map((c, i) => (
            <ServiceCard
              key={c.id}
              card={c}
              num={i + 1}
              total={n}
              onProjects={(idx) => openDocs(c, idx)}
              onStart={() => onOpenProjectModal?.(c.title)}
            />
          ))}
        </div>
      </section>

      <PreviousProjectModal
        isOpen={docsOpen}
        onClose={() => setDocsOpen(false)}
        data={portfolio}
        initialProjectIdx={projectIdx}
        onStartProject={(title) => onOpenProjectModal?.(title)}
      />
    </>
  );
}
