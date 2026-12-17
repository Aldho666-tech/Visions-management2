"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Briefcase, ChevronDown, CheckCircle2, Clapperboard, Link2, MapPin, Users, Wallet, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ParallaxFlowSection from "@/components/ui/ParallaxFlowSection";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
import Footer from "@/components/Footer";
import ProjectModal from "@/components/Modals/ProjectModal";
import TalentModal from "@/components/Modals/TalentModal";
import CustomCursor from "@/components/ui/CustomCursor";
import { CAREERS_EMAIL, jobs, type Job } from "@/data/careers";
import { waLink } from "@/data/news";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-[#9A7442]">
      <span className="h-1.5 w-1.5 rotate-45 bg-[#C79B63]" aria-hidden="true" />
      {children}
    </span>
  );
}

function Chip({ icon: Icon, children, strong }: { icon: React.ElementType; children: React.ReactNode; strong?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] ${
        strong ? "bg-[#C79B63]/15 text-[#6E5230]" : "bg-[#171717]/[0.05] text-neutral-700"
      }`}
    >
      <Icon className="h-3.5 w-3.5 text-[#9A7442]" strokeWidth={1.6} />
      {children}
    </span>
  );
}

const typeIcon = (job: Job) => (job.type === "Freelance" ? Clapperboard : Users);

/* ---------------- modal ---------------- */

function Modal({ open, onClose, label, children, wide }: { open: boolean; onClose: () => void; label: string; children: React.ReactNode; wide?: boolean }) {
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
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            className={`relative z-10 max-h-[92vh] w-full overflow-y-auto overscroll-contain bg-[#F8F7F4] text-[#171717] ${wide ? "max-w-6xl" : "max-w-xl"}`}
            data-lenis-prevent
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 z-10 cursor-pointer p-2 text-neutral-500 transition-colors hover:text-[#171717] sm:right-5 sm:top-5"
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

/* ---------------- application form ---------------- */

function ApplyForm({ position: fixedPosition, roles, compact }: { position?: string; roles?: string[]; compact?: boolean }) {
  const [form, setForm] = useState({ role: "", name: "", email: "", phone: "", portfolio: "", message: "" });
  const position = fixedPosition ?? form.role;
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const lines = [
    `Position: ${position}`,
    `Full name: ${form.name}`,
    `Email: ${form.email}`,
    `WhatsApp: ${form.phone}`,
    `Portfolio: ${form.portfolio}`,
    ...(form.message ? ["", form.message] : []),
  ].join("\n");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(`Hi Visions Management, I'd like to apply.\n\n${lines}`), "_blank", "noopener");
    setSent(true);
  };

  const mailto = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${position} – ${form.name}`)}&body=${encodeURIComponent(lines)}`;
  const field =
    "mt-1.5 w-full border border-black/15 bg-white px-3.5 py-2.5 text-[14px] text-[#171717] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#9A7442]";

  if (sent) {
    return (
      <div className="py-6">
        <CheckCircle2 className="h-8 w-8 text-[#9A7442]" strokeWidth={1.5} />
        <h3 className="mt-4 text-2xl tracking-[-0.01em]">Thank you, {form.name.split(" ")[0] || "there"}!</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          Your application opened in WhatsApp. Press send there and we&apos;ll get back to you soon. Prefer email? Send it to{" "}
          <a href={mailto} className="text-[#9A7442] underline underline-offset-4">
            {CAREERS_EMAIL}
          </a>
          .
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-5 cursor-pointer text-sm text-neutral-500 underline underline-offset-4 hover:text-[#171717]">
          Edit application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <h3 className={`tracking-[-0.02em] ${compact ? "text-3xl" : "text-3xl sm:text-[2.2rem]"}`}>Apply Now</h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
        Tell us a bit about yourself and share your portfolio so we can get to know your work better.
      </p>
      <div className="mt-6 space-y-4">
        {!fixedPosition && roles && (
          <label className="block text-[13px] font-medium text-neutral-800">
            Role <span className="text-[#9A7442]">*</span>
            <span className="relative block">
            <select
              required
              value={form.role}
              onChange={set("role")}
              className={`${field} cursor-pointer appearance-none pr-11 ${form.role ? "" : "text-neutral-400"}`}
            >
              <option value="" disabled>
                Choose the role you&apos;re applying for
              </option>
              {roles.map((r) => (
                <option key={r} value={r} className="text-[#171717]">
                  {r}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 mt-[3px] h-4 w-4 -translate-y-1/2 text-neutral-500" strokeWidth={1.6} />
            </span>
          </label>
        )}
        <label className="block text-[13px] font-medium text-neutral-800">
          Full Name <span className="text-[#9A7442]">*</span>
          <input required value={form.name} onChange={set("name")} placeholder="Your full name" className={field} />
        </label>
        <label className="block text-[13px] font-medium text-neutral-800">
          Email Address <span className="text-[#9A7442]">*</span>
          <input required type="email" value={form.email} onChange={set("email")} placeholder="Your email address" className={field} />
        </label>
        <label className="block text-[13px] font-medium text-neutral-800">
          WhatsApp Number <span className="text-[#9A7442]">*</span>
          <input required type="tel" value={form.phone} onChange={set("phone")} placeholder="+62 812 3456 7890" className={field} />
        </label>
        <label className="block text-[13px] font-medium text-neutral-800">
          Portfolio Link <span className="text-[#9A7442]">*</span>
          <span className="relative block">
            <Link2 className="pointer-events-none absolute left-3.5 top-1/2 mt-[3px] h-4 w-4 -translate-y-1/2 text-neutral-400" strokeWidth={1.6} />
            <input
              required
              value={form.portfolio}
              onChange={set("portfolio")}
              placeholder="Google Drive, Behance, Instagram…"
              className={`${field} pl-10`}
            />
          </span>
        </label>
        <label className="block text-[13px] font-medium text-neutral-800">
          Message <span className="font-normal text-neutral-500">(optional)</span>
          <textarea rows={3} value={form.message} onChange={set("message")} placeholder="Anything else you'd like us to share?" className={`${field} resize-none`} />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#171717] px-6 py-3.5 text-sm text-white transition-colors hover:bg-[#9A7442]"
      >
        Submit Application <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-xs text-neutral-500">
        Sends to our WhatsApp (+62 882-3131-9267).{" "}
        <a href={mailto} className="underline underline-offset-4 hover:text-[#171717]">
          Or apply by email
        </a>
      </p>
    </form>
  );
}

/* ---------------- job details ---------------- */

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-lg tracking-[-0.01em]">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((x) => (
          <li key={x} className="flex gap-2.5 text-[14px] leading-snug text-neutral-700">
            <CheckCircle2 className="mt-px h-4 w-4 shrink-0 text-[#9A7442]" strokeWidth={1.6} />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function JobDetails({ job, onBack }: { job: Job; onBack: () => void }) {
  const TypeIcon = typeIcon(job);
  return (
    <div className="grid lg:grid-cols-[1.45fr_1fr]">
      <div className="p-6 sm:p-10">
        <button type="button" onClick={onBack} className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-neutral-500 hover:text-[#171717]">
          <ArrowLeft className="h-4 w-4" /> Back to Careers
        </button>
        <h2 className="mt-6 text-[2.2rem] leading-[1.05] tracking-[-0.02em] sm:text-5xl">{job.title}</h2>
        <div className="mt-5 flex flex-wrap gap-2">
          <Chip icon={TypeIcon}>{job.typeLong}</Chip>
          <Chip icon={MapPin}>{job.location}</Chip>
          {job.pay && (
            <Chip icon={Wallet} strong={job.payOnCard}>
              {job.pay}
            </Chip>
          )}
        </div>

        <div className="mt-8 border-b border-black/10 pb-8">
          <h3 className="text-lg tracking-[-0.01em]">About the Role</h3>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-neutral-700">{job.about}</p>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <List title="What You'll Be Doing" items={job.doing} />
          <List title="What We're Looking For" items={job.lookingFor} />
        </div>

        {job.careerOpportunity && (
          <div className="mt-10 flex items-center gap-5 bg-[#EFE9DF] p-5 sm:p-6">
            <Briefcase className="h-6 w-6 shrink-0 text-[#9A7442]" strokeWidth={1.5} />
            <div className="h-10 w-px bg-black/10" aria-hidden />
            <div>
              <p className="text-[15px] text-[#171717]">Career Opportunity</p>
              <p className="mt-0.5 text-[13px] leading-snug text-neutral-600">Potential to join Visions Management as a permanent team member.</p>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-black/10 bg-[#EFE9DF]/60 p-6 sm:p-10 lg:border-l lg:border-t-0">
        <ApplyForm key={job.slug} position={job.title} />
      </div>
    </div>
  );
}

/* ---------------- page sections ---------------- */

function JobCard({ job, onOpen }: { job: Job; onOpen: () => void }) {
  const TypeIcon = typeIcon(job);
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full cursor-pointer flex-col border border-black/10 bg-white/70 p-6 text-left transition-all duration-500 hover:-translate-y-1 hover:border-black/25 hover:bg-white hover:shadow-[0_20px_40px_-25px_rgba(0,0,0,0.35)] sm:p-8"
    >
      <h3 className="text-2xl leading-tight tracking-[-0.01em] text-[#171717] sm:text-[1.75rem]">{job.title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        <Chip icon={TypeIcon}>{job.type}</Chip>
        <Chip icon={MapPin}>{job.location}</Chip>
      </div>
      <p className="mt-5 text-[15px] leading-relaxed text-neutral-600">{job.cardSummary}</p>
      {job.payOnCard && job.pay && (
        <div className="mt-5">
          <Chip icon={Wallet} strong>
            {job.pay}
          </Chip>
        </div>
      )}
      <span className="mt-auto block w-full pt-8">
        <span className="flex items-center gap-2 border-t border-black/10 pt-5 text-sm text-[#171717]">
          View details
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </span>
    </button>
  );
}

function CareersSection({ onOpenJob, onApply }: { onOpenJob: (j: Job) => void; onApply: () => void }) {
  const open = jobs.filter((j) => j.open !== false);
  return (
    <section className="mx-auto max-w-[1360px] px-5 py-16 sm:px-10 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <Label>Open positions</Label>
          <h2 className="mt-5 text-[2.2rem] leading-[1.05] tracking-[-0.02em] text-[#171717] sm:text-5xl">
            Find your <span className="text-[#9A7442]">role</span>
          </h2>
        </div>
        <div className="flex items-center gap-5 border border-[#C79B63]/40 bg-[#EFE9DF] p-5 sm:p-6 lg:col-span-6">
          <Briefcase className="h-7 w-7 shrink-0 text-[#9A7442]" strokeWidth={1.5} />
          <div className="h-12 w-px shrink-0 bg-black/10" aria-hidden />
          <div className="grid gap-1 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-6">
            <p className="text-[17px] leading-tight text-[#171717]">
              Internship with
              <br className="hidden sm:block" /> Career Opportunities
            </p>
            <p className="text-[13px] leading-relaxed text-neutral-600">
              Outstanding interns may have the opportunity to continue their career with Visions Management as a permanent team member.
            </p>
          </div>
        </div>
      </div>

      {open.length > 0 ? (
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {open.map((job) => (
            <JobCard key={job.slug} job={job} onOpen={() => onOpenJob(job)} />
          ))}
        </div>
      ) : (
        <p className="mt-10 border-y border-black/10 py-10 text-[15px] text-neutral-600">There are no open positions right now.</p>
      )}

      <div className="mt-12 grid gap-6 bg-[#171717] p-8 text-[#F3EFE7] sm:mt-16 sm:p-10 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10">
        <h2 className="text-3xl leading-[1.05] tracking-[-0.02em] sm:text-4xl">
          Ready to <span className="text-[#C79B63]">Apply?</span>
        </h2>
        <p className="text-[15px] leading-relaxed text-neutral-300 md:border-l md:border-white/15 md:pl-10">
          Send us your application, CV, and portfolio link. We&apos;d love to hear from you.
        </p>
        <button
          type="button"
          onClick={onApply}
          className="inline-flex cursor-pointer items-center justify-center gap-2 bg-[#C79B63] px-7 py-3.5 text-sm text-[#171717] transition-colors hover:bg-[#d8ab73]"
        >
          Apply Now <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

export default function CareersPage() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [talentModalOpen, setTalentModalOpen] = useState(false);
  const [job, setJob] = useState<Job | null>(null);
  const [general, setGeneral] = useState(false);

  const sections = [
    {
      id: "hero-banner",
      bgClassName: "bg-[#171717]",
      noPadding: true,
      component: (
        <PageHeroBanner
          category="CAREERS"
          title="Join Our"
          highlightTitle="Team."
          subtitle="We're looking for creative, curious, and motivated individuals to work with us. Whether you're a university student or a fresh graduate, this is an opportunity to gain real-world experience, develop your skills, and build your portfolio through hands-on projects."
          imageUrl="https://images.unsplash.com/photo-1596483941348-cb6d15e0fd60?auto=format&fit=crop&q=80&w=1920"
        />
      ),
    },
    {
      id: "careers",
      bgClassName: "bg-[#F8F7F4]",
      noPadding: true,
      component: <CareersSection onOpenJob={setJob} onApply={() => setGeneral(true)} />,
    },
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

        <Modal open={!!job} onClose={() => setJob(null)} label={job?.title ?? "Job details"} wide>
          {job && <JobDetails job={job} onBack={() => setJob(null)} />}
        </Modal>
        <Modal open={general} onClose={() => setGeneral(false)} label="Apply now">
          <div className="p-6 sm:p-10">
            <Label>Ready to apply</Label>
            <div className="mt-4">
              <ApplyForm roles={jobs.filter((j) => j.open !== false).map((j) => j.title)} compact />
            </div>
          </div>
        </Modal>

        <ProjectModal isOpen={projectModalOpen} onClose={() => setProjectModalOpen(false)} />
        <TalentModal isOpen={talentModalOpen} onClose={() => setTalentModalOpen(false)} />
      </main>
    </SmoothScroll>
  );
}
