"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ParallaxFlowSection from "@/components/ui/ParallaxFlowSection";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
import Footer from "@/components/Footer";
import ProjectModal from "@/components/Modals/ProjectModal";
import TalentModal from "@/components/Modals/TalentModal";
import CustomCursor from "@/components/ui/CustomCursor";
import { articles, events, formatEventDate, formatEventMonth, waLink, type EventItem } from "@/data/news";

type Tab = "news" | "events";

const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-[#9A7442]">
      <span className="h-1.5 w-1.5 rotate-45 bg-[#C79B63]" aria-hidden="true" />
      {children}
    </span>
  );
}

function NewsTab() {
  return (
    <div className="grid gap-5 lg:grid-cols-[3fr_2fr]">
      {articles.map((a) => (
        <Link
          key={a.slug}
          href={`/news/${a.slug}`}
          className="group grid grid-cols-1 overflow-hidden border border-black/10 bg-white/60 transition-colors hover:border-black/25 sm:grid-cols-[2fr_3fr]"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200 sm:aspect-auto sm:min-h-[240px]">
            <img
              src={a.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]"
            />
          </div>
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-8">
            <div>
              <Label>{a.category}</Label>
              <h2 className="mt-4 text-2xl leading-[1.15] tracking-[-0.01em] text-[#171717] sm:text-[1.9rem]">{a.title}</h2>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-600">{a.excerpt}</p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm text-[#171717]">
              Read article
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}

      <div className="flex flex-col justify-center border border-black/10 bg-[#EFE9DF] p-6 sm:p-8">
        <Label>Up next</Label>
        <h2 className="mt-4 text-3xl leading-[1.05] tracking-[-0.02em] text-[#171717] sm:text-4xl">
          Coming <span className="text-[#9A7442]">soon</span>
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-600">
          We&apos;re preparing our next stories and partnership highlights. Check back soon.
        </p>
      </div>
    </div>
  );
}

function EventRow({ ev, past }: { ev: EventItem; past: boolean }) {
  const dateLabel = formatEventDate(ev.date);
  return (
    <article className={`grid gap-6 border-t border-black/10 py-8 sm:py-10 md:grid-cols-[5fr_7fr] md:gap-10 ${past ? "opacity-60" : ""}`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
        <img src={ev.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3">
          <Label>{ev.category}</Label>
          {past && <span className="text-[12px] text-neutral-500">· Past event</span>}
        </div>
        <h3 className="mt-3 text-3xl leading-[1.05] tracking-[-0.02em] text-[#171717] sm:text-[2.6rem]">{ev.title}</h3>
        <p className="mt-2 text-[15px] text-neutral-600">{ev.hosts}</p>

        <div className="mt-5 flex flex-col gap-2 text-sm text-[#171717] sm:flex-row sm:items-center sm:gap-6">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-[#9A7442]" strokeWidth={1.5} />
            {dateLabel}
          </span>
          <span className="hidden h-4 w-px bg-black/15 sm:block" aria-hidden />
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#9A7442]" strokeWidth={1.5} />
            {ev.time}
          </span>
        </div>

        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-700">{ev.description}</p>

        <div className="mt-6 grid gap-6 border-t border-black/10 pt-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-neutral-500">Event highlights</p>
            <ul className="mt-3 space-y-1.5 text-sm text-neutral-700">
              {ev.expect.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-[0.6em] h-px w-3 shrink-0 bg-[#C79B63]" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          {!past && (
            <a
              href={waLink(`Hi Visions Management, I'd like to register for ${ev.title} (${ev.hosts}) on ${dateLabel}, ${ev.time}.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 self-start bg-[#171717] px-6 py-3.5 text-sm text-white transition-colors hover:bg-[#9A7442] lg:self-end"
            >
              Register now <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function EventsTab() {
  const today = todayIso();
  const sorted = useMemo(() => [...events].sort((a, b) => a.date.localeCompare(b.date)), []);
  const upcoming = sorted.filter((e) => e.date >= today);
  const past = sorted.filter((e) => e.date < today).reverse();
  const months = useMemo(() => Array.from(new Set(upcoming.map((e) => e.date.slice(0, 7)))), [upcoming]);
  const [month, setMonth] = useState<string>("all");
  const shown = month === "all" ? upcoming : upcoming.filter((e) => e.date.startsWith(month));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl leading-[1.05] tracking-[-0.02em] text-[#171717] sm:text-4xl">Upcoming events</h2>
        {months.length > 0 && (
          <label className="inline-flex items-center gap-2 text-sm text-neutral-600">
            <CalendarDays className="h-4 w-4 text-[#9A7442]" strokeWidth={1.5} />
            <span className="sr-only">View by month</span>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="cursor-pointer border-b border-black/20 bg-transparent py-1 pr-1 text-sm text-[#171717] outline-none focus:border-[#9A7442]"
            >
              <option value="all">All months</option>
              {months.map((m) => (
                <option key={m} value={m}>
                  {formatEventMonth(`${m}-01`)}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="mt-8">
        {shown.length > 0 ? (
          shown.map((ev) => <EventRow key={ev.slug} ev={ev} past={false} />)
        ) : (
          <p className="border-t border-black/10 py-10 text-[15px] text-neutral-600">
            No upcoming events yet. Check back soon.
          </p>
        )}
      </div>

      {past.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl tracking-[-0.01em] text-[#171717]">Past events</h2>
          <div className="mt-6">
            {past.map((ev) => (
              <EventRow key={ev.slug} ev={ev} past />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function NewsPageContent({ initialTab = "news" }: { initialTab?: Tab }) {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [talentModalOpen, setTalentModalOpen] = useState(false);
  const [tab, setTab] = useState<Tab>(initialTab);

  const switchTab = (t: Tab) => {
    setTab(t);
    const url = t === "events" ? "/news?tab=events" : "/news";
    window.history.replaceState(null, "", url);
  };

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "news", label: "News", count: articles.length },
    { key: "events", label: "Events", count: events.filter((e) => e.date >= todayIso()).length },
  ];

  const sections = [
    {
      id: "hero-banner",
      bgClassName: "bg-[#171717]",
      noPadding: true,
      component: (
        <PageHeroBanner
          category="INSIGHTS & UPDATES"
          title="News &"
          highlightTitle="Events"
          subtitle="The latest news, event highlights, and updates from Visions Management."
          imageUrl="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1920"
        />
      ),
    },
    {
      id: "news-section",
      bgClassName: "bg-[#F8F7F4]",
      component: (
        <section className="mx-auto max-w-[1360px] px-5 py-14 sm:px-10 sm:py-20">
          <div className="flex gap-8 border-b border-black/10" role="tablist" aria-label="News and events">
            {tabs.map((t) => {
              const on = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => switchTab(t.key)}
                  className={`relative -mb-px cursor-pointer border-b pb-4 text-lg transition-colors sm:text-xl ${
                    on ? "border-[#171717] text-[#171717]" : "border-transparent text-neutral-400 hover:text-neutral-700"
                  }`}
                >
                  {t.label}
                  <sup className="ml-1 text-[11px] text-[#9A7442]">{t.count}</sup>
                </button>
              );
            })}
          </div>

          <div className="mt-10 sm:mt-12">{tab === "news" ? <NewsTab /> : <EventsTab />}</div>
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
            <ParallaxFlowSection key={sec.id} id={sec.id} bgClassName={sec.bgClassName} noPadding={sec.noPadding}>
              {sec.component}
            </ParallaxFlowSection>
          ))}
        </div>

        <ProjectModal isOpen={projectModalOpen} onClose={() => setProjectModalOpen(false)} />
        <TalentModal isOpen={talentModalOpen} onClose={() => setTalentModalOpen(false)} />
      </main>
    </SmoothScroll>
  );
}
