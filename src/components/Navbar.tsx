"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenProjectModal?: () => void;
  onOpenTalentModal?: () => void;
}

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Partners", href: "/partners" },
  { name: "News & Events", href: "/news" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar({ onOpenProjectModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 text-[#F8F7F4] transition-colors duration-300 ${
        solid ? "bg-[#171717] border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/logo-vm.svg" alt="" className="h-7 w-auto sm:h-9" />
          <span className="text-[13px] uppercase leading-none tracking-[0.28em] sm:text-sm">
            Visions<span className="hidden sm:inline"> Management</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 whitespace-nowrap text-sm xl:flex 2xl:gap-8">
          {navLinks.map((link) => {
            const active = (pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href + "/")));
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`transition-colors ${active ? "text-[#C79B63]" : "text-neutral-200 hover:text-white"}`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenProjectModal}
            className="hidden border border-white/40 px-5 py-2 text-sm transition-colors hover:border-white hover:bg-white hover:text-[#171717] sm:inline-flex whitespace-nowrap"
          >
            Collab with us
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="p-1 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 bottom-0 top-16 bg-[#171717] px-5 pb-10 pt-6 transition-opacity duration-200 sm:top-20 xl:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`border-b border-white/10 py-4 text-2xl ${
                (pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href + "/"))) ? "text-[#C79B63]" : "text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <button
          onClick={() => {
            setOpen(false);
            onOpenProjectModal?.();
          }}
          className="mt-8 w-full bg-[#F8F7F4] py-3.5 text-sm font-medium text-[#171717]"
        >
          Collab with us
        </button>
      </div>
    </header>
  );
}
