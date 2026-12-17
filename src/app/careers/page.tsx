"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Briefcase, MapPin, Wallet, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ParallaxFlowSection from "@/components/ui/ParallaxFlowSection";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
import Footer from "@/components/Footer";
import ProjectModal from "@/components/Modals/ProjectModal";
import TalentModal from "@/components/Modals/TalentModal";
import CustomCursor from "@/components/ui/CustomCursor";
import { CAREERS_EMAIL, formatPosted, jobs, type Job } from "@/data/careers";
import { waLink } from "@/data/news";

const OPEN_APPLICATION = "Open Application";

function Label({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] ${
        tone === "dark" ? "text-[#C79B63]" : "text-[#9A7442]"
      }`}
    >
      <span className="h-1.5 w-1.5 rotate-45 bg-[#C79B63]" aria-hidden="true" />
      {children}
    </span>
  );
}

function Meta({ job, tone = "light" }: { job: Job; tone?: "light" | "dark" }) {
  const c = tone === "dark" ? "text-neutral-300" : "text-neutral-600";
  const i = "h-4 w-4 text-[#9A7442]";
  return (
    <div className={`flex flex-wrap gap-x-5 gap-y-2 text-sm ${c}`}>
      <span className="inline-flex items-center gap-2">
        <Briefcase className={i} strokeWidth={1.5} />
        {job.type}
      </span>
      <span className="inline-flex items-center gap-2">
        <MapPin className={i} strokeWidth={1.5} />
        {job.location}
      </span>
      {job.compensation && (
        <span className="inline-flex items-center gap-2">
          <Wallet className={i} strokeWidth={1.5} />
          {job.compensation}
        </span>
      )}
    </div>
  );
}

/** Dark sheet used for the job details and the application form. */
function Sheet({ open, onClose, children, label }: { open: boolean; onClose: () => void; children: React.ReactNode; label: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden bg-[#171717] text-[#F3EFE7]"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 cursor-pointer p-2 text-neutral-400 transition-colors hover:text-white sm:right-6 sm:top-6"
              aria-label="Close"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function ApplyForm({ position, onDone }: { position: string; onDone: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", link: "", message: "" });
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const body = [
    `Position: ${position}`,
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone}`,
    form.link ? `LinkedIn / Portfolio: ${form.link}` : "",
    "",
    form.message,
    "",
    "(CV attached)",
  ]
    .filter((l, i) => l !== "" || i > 4)
    .join("\n");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Application: ${position} – ${form.name}`;
    window.location.href = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    "mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-[15px] text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-[#C79B63]";

  if (sent) {
    return (
      <div className="px-6 py-12 sm:px-10 sm:py-14">
        <Label tone="dark">Almost done</Label>
        <h2 className="mt-4 text-3xl leading-[1.05] tracking-[-0.02em]">Your email is ready</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-neutral-300">
          We opened your email app with your application filled in. Attach your CV (PDF) and press send. If nothing opened,
          email us at{" "}
          <a href={`mailto:${CAREERS_EMAIL}`} className="text-[#C79B63] underline underline-offset-4">
            {CAREERS_EMAIL}
          </a>{" "}
          or send it on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={waLink(`Hi Visions Management, I'd like to apply.\n\n${body.replace("(CV attached)", "")}`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-sm text-white transition-colors hover:border-[#C79B63] hover:text-[#C79B63]"
          >
            Send on WhatsApp <ArrowUpRight className="h-4 w-4" />
          </a>
          <button type="button" onClick={onDone} className="cursor-pointer px-2 py-3 text-sm text-neutral-400 hover:text-white">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-6 pt-8 sm:px-10 sm:pt-10" data-lenis-prevent>
        <Label tone="dark">Apply now</Label>
        <h2 className="mt-4 pr-8 text-3xl leading-[1.05] tracking-[-0.02em] sm:text-4xl">{position}</h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <label className="block text-[13px] text-neutral-400">
            Full name *
            <input required value={form.name} onChange={set("name")} placeholder="Your name" className={field} />
          </label>
          <label className="block text-[13px] text-neutral-400">
            Email *
            <input required type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" className={field} />
          </label>
          <label className="block text-[13px] text-neutral-400">
            Phone / WhatsApp *
            <input required type="tel" value={form.phone} onChange={set("phone")} placeholder="+62 812 3456 7890" className={field} />
          </label>
          <label className="block text-[13px] text-neutral-400">
            LinkedIn or portfolio
            <input value={form.link} onChange={set("link")} placeholder="https://" className={field} />
          </label>
          <label className="block text-[13px] text-neutral-400 sm:col-span-2">
            Why you&apos;d be a great fit *
            <textarea required rows={4} value={form.message} onChange={set("message")} placeholder="Tell us a little about yourself and your work" className={`${field} resize-none`} />
          </label>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-neutral-500">
          Submitting opens your email app with this application filled in, addressed to {CAREERS_EMAIL}. Attach your CV (PDF) before you send it.
        </p>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4 sm:px-10">
        <button type="button" onClick={onDone} className="cursor-pointer text-[13px] text-neutral-400 hover:text-white">
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 bg-[#C79B63] px-6 py-3 text-sm text-[#171717] transition-colors hover:bg-[#d8ab73]"
        >
          Continue to email <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

const steps = [
  { k: "01", t: "Apply", d: "Send your details, CV and portfolio. It takes five minutes." },
  { k: "02", t: "Intro chat", d: "A relaxed call or coffee to get to know you and your work." },
  { k: "03", t: "Small task", d: "A short task close to the real job, so we both know it fits." },
  { k: "04", t: "Welcome", d: "We sort the details and you start on live projects." },
];

function JobRow({ job, index, open, onToggle, onApply }: { job: Job; index: number; open: boolean; onToggle: () => void; onApply: () => void }) {
  return (
    <li className="border-b border-black/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="group grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-7 text-left sm:grid-cols-[4rem_1fr_auto] sm:py-9"
      >
        <span className="text-xs tabular-nums text-[#9A7442]">{String(index + 1).padStart(2, "0")}</span>
        <span className="min-w-0">
          <span className="block text-[1.7rem] leading-[1.1] tracking-[-0.02em] text-[#171717] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-x-2 sm:text-[2.6rem] lg:text-5xl">
            {job.title}
          </span>
          <span className="mt-3 block">
            <Meta job={job} />
          </span>
        </span>
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 sm:h-14 sm:w-14 ${
            open
              ? "rotate-90 border-[#171717] bg-[#171717] text-white"
              : "border-black/20 text-[#171717] group-hover:border-[#9A7442] group-hover:bg-[#9A7442] group-hover:text-white"
          }`}
          aria-hidden
        >
          <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-10 pb-10 sm:pl-20 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[16px] leading-relaxed text-neutral-700">{job.summary}</p>
                <p className="mt-4 text-xs text-neutral-500">Posted {formatPosted(job.posted)}</p>
                <button
                  type="button"
                  onClick={onApply}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 bg-[#171717] px-6 py-3.5 text-sm text-white transition-colors hover:bg-[#9A7442]"
                >
                  Apply for this role <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
              {[
                ["What you'll do", job.responsibilities],
                ["What we're looking for", job.requirements],
              ].map(([title, items]) => (
                <div key={title as string} className="lg:col-span-4">
                  <p className="text-[13px] text-neutral-500">{title as string}</p>
                  <ul className="mt-3 border-t border-black/10">
                    {(items as string[]).map((x) => (
                      <li key={x} className="flex gap-3 border-b border-black/10 py-2.5 text-sm text-neutral-800">
                        <span className="mt-[0.6em] h-px w-3 shrink-0 bg-[#C79B63]" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function RolesSection({ onApply }: { onApply: (position: string) => void }) {
  const open = jobs.filter((j) => j.open !== false);
  const types = useMemo(() => Array.from(new Set(open.map((j) => j.type))), [open]);
  const locations = useMemo(() => Array.from(new Set(open.map((j) => j.location))), [open]);
  const [type, setType] = useState("all");
  const [location, setLocation] = useState("all");
  const [expanded, setExpanded] = useState<string | null>(open[0]?.slug ?? null);

  const shown = open.filter((j) => (type === "all" || j.type === type) && (location === "all" || j.location === location));
  const tabs = [{ k: "all", l: "All roles", n: open.length }, ...types.map((t) => ({ k: t, l: t, n: open.filter((j) => j.type === t).length }))];

  return (
    <section id="open-roles" className="mx-auto max-w-[1360px] px-5 py-20 sm:px-10 sm:py-28">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Label>Open positions</Label>
          <h2 className="mt-6 text-[2.4rem] leading-[1.05] tracking-[-0.02em] text-[#171717] sm:text-6xl">
            Find your <span className="text-[#9A7442]">seat</span> at the table
          </h2>
        </div>
        {locations.length > 1 && (
          <div className="lg:col-span-4 lg:col-start-9 lg:flex lg:justify-end">
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              aria-label="Location"
              className="cursor-pointer border-b border-black/20 bg-transparent py-1.5 pr-1 text-sm text-[#171717] outline-none focus:border-[#9A7442]"
            >
              <option value="all">All locations</option>
              {locations.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {open.length > 0 && (
        <div className="no-scrollbar -mx-5 mt-10 flex gap-x-7 overflow-x-auto whitespace-nowrap border-b border-black/10 px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Contract type">
          {tabs.map((t) => {
            const on = type === t.k;
            return (
              <button
                key={t.k}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setType(t.k)}
                className={`relative -mb-px shrink-0 cursor-pointer border-b pb-3 text-sm transition-colors ${
                  on ? "border-[#171717] text-[#171717]" : "border-transparent text-neutral-500 hover:text-neutral-800"
                }`}
              >
                {t.l}
                <sup className="ml-1 text-[10px] text-[#9A7442]">{t.n}</sup>
              </button>
            );
          })}
        </div>
      )}

      {shown.length > 0 ? (
        <ol>
          {shown.map((job, i) => (
            <JobRow
              key={job.slug}
              job={job}
              index={i}
              open={expanded === job.slug}
              onToggle={() => setExpanded(expanded === job.slug ? null : job.slug)}
              onApply={() => onApply(job.title)}
            />
          ))}
        </ol>
      ) : (
        <p className="border-b border-black/10 py-10 text-[15px] text-neutral-600">
          {open.length === 0 ? "There are no open positions right now. Send us an open application below." : "No positions match these filters."}
        </p>
      )}
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="bg-[#EFE9DF]">
      <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-10 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Label>How we hire</Label>
            <h2 className="mt-6 text-[2.2rem] leading-[1.05] tracking-[-0.02em] text-[#171717] sm:text-5xl">Simple, quick and human</h2>
          </div>
        </div>
        <ol className="mt-12 grid gap-px bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.k} className="group bg-[#EFE9DF] p-6 transition-colors duration-500 hover:bg-[#171717] sm:p-8">
              <span className="text-5xl leading-none tracking-[-0.03em] text-[#9A7442] transition-colors group-hover:text-[#C79B63] sm:text-6xl">{s.k}</span>
              <h3 className="mt-10 text-xl text-[#171717] transition-colors group-hover:text-white sm:text-2xl">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 transition-colors group-hover:text-neutral-400">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function OpenApplication({ onApply }: { onApply: () => void }) {
  return (
    <section className="relative overflow-hidden bg-[#171717] text-[#F3EFE7]">
      <img
        src="/projects/membumi/poster-8.jpg"
        alt=""
        aria-hidden
        className="absolute inset-y-0 right-0 hidden h-full w-[42%] object-cover opacity-50 lg:block"
      />
      <div className="absolute inset-y-0 right-0 hidden w-[42%] bg-gradient-to-r from-[#171717] to-transparent lg:block" aria-hidden />
      <div className="relative mx-auto max-w-[1360px] px-5 py-20 sm:px-10 sm:py-28">
        <div className="max-w-2xl">
          <Label tone="dark">Open application</Label>
          <h2 className="mt-6 text-[2.6rem] leading-[1] tracking-[-0.03em] sm:text-7xl">
            Don&apos;t see the right <span className="text-[#C79B63]">role?</span>
          </h2>
          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-neutral-300">
            We&apos;re always happy to meet talented people. Send us your CV and tell us how you&apos;d like to work with us.
          </p>
          <button
            type="button"
            onClick={onApply}
            className="mt-10 inline-flex cursor-pointer items-center gap-3 bg-[#C79B63] px-7 py-4 text-sm text-[#171717] transition-colors hover:bg-[#d8ab73]"
          >
            Send an open application <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function CareersPage() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [talentModalOpen, setTalentModalOpen] = useState(false);
  const [applyFor, setApplyFor] = useState<string | null>(null);

  const sections = [
    {
      id: "hero-banner",
      bgClassName: "bg-[#171717]",
      noPadding: true,
      component: (
        <PageHeroBanner
          category="JOIN US"
          title="Careers at"
          highlightTitle="Visions"
          subtitle="We're a small team connecting brands, businesses and communities across Bali. If you want your work to matter from day one, build it with us."
          imageUrl="https://images.unsplash.com/photo-1596483941348-cb6d15e0fd60?auto=format&fit=crop&q=80&w=1920"
        />
      ),
    },
    { id: "careers", bgClassName: "bg-[#F8F7F4]", noPadding: true, component: <RolesSection onApply={setApplyFor} /> },
    { id: "process", bgClassName: "bg-[#EFE9DF]", noPadding: true, component: <ProcessSection /> },
    { id: "open-application", bgClassName: "bg-[#171717]", noPadding: true, component: <OpenApplication onApply={() => setApplyFor(OPEN_APPLICATION)} /> },
    {
      id: "contact",
      bgClassName: "bg-[#171717]",
      noPadding: true,
      component: (
        <Footer onOpenProjectModal={() => setProjectModalOpen(true)} onOpenTalentModal={() => setTalentModalOpen(true)} />
      ),
    },
  ];

  return (
    <SmoothScroll>
      <main className="min-h-screen bg-[#171717] text-[#171717]">
        <CustomCursor />
        <Navbar onOpenProjectModal={() => setProjectModalOpen(true)} onOpenTalentModal={() => setTalentModalOpen(true)} />
        <div className="relative w-full">
          {sections.map((sec) => (
            <ParallaxFlowSection key={sec.id} id={sec.id} bgClassName={sec.bgClassName} noPadding={sec.noPadding}>
              {sec.component}
            </ParallaxFlowSection>
          ))}
        </div>
        <Sheet open={!!applyFor} onClose={() => setApplyFor(null)} label="Apply now">
          {applyFor && <ApplyForm key={applyFor} position={applyFor} onDone={() => setApplyFor(null)} />}
        </Sheet>
        <ProjectModal isOpen={projectModalOpen} onClose={() => setProjectModalOpen(false)} />
        <TalentModal isOpen={talentModalOpen} onClose={() => setTalentModalOpen(false)} />
      </main>
    </SmoothScroll>
  );
}
