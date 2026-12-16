"use client";

import React, { useState, useMemo } from "react";
import { Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionLabel } from "@/components/home/ui";
import { LineReveal } from "@/components/home/motion";

type CategoryFilter = "all" | "social-media" | "content-production" | "partnership-management" | "branding";

interface MediaItem {
  id: string;
  category: "social-media" | "content-production" | "partnership-management" | "branding";
  brand: string;
  brandCategory: string;
  brandLogo?: string;
  type: "video" | "image";
  src: string;
  poster?: string;
  title: string;
  subtitle: string;
  aspectRatio: "portrait" | "landscape" | "square";
  tag: string;
}

export default function AboutPreviousProjectsSection() {
  const [activeTab, setActiveTab] = useState<CategoryFilter>("all");
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const mediaItems: MediaItem[] = [
    // --- SOCIAL MEDIA MANAGEMENT: The Bowl ---
    {
      id: "bowl-reel-1",
      category: "social-media",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "video",
      src: "/projects/the-bowl/the-bowl-reel-1.mp4",
      poster: "/projects/the-bowl/poster-1.jpg",
      title: "Signature Bowls & Fresh Energy",
      subtitle: "High-retention video reel highlighting daily menu craftsmanship and wholesome island lifestyle.",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "forketta-photo-3",
      category: "content-production",
      brand: "Forketta",
      brandCategory: "Sanur, Bali · Italian Dining Experience",
      brandLogo: "/partners/forketta-logo.png",
      type: "image",
      src: "/projects/forketta/forketta-3.jpg",
      title: "Rustic Dining Architecture",
      subtitle: "Warm, ambient interior and dining table styling tailored for luxury hospitality.",
      aspectRatio: "landscape",
      tag: "Interior Photography",
    },
    {
      id: "tiny-reel-1",
      category: "content-production",
      brand: "Tiny Cafe Bali",
      brandCategory: "Canggu, Bali · Specialty Coffee & Matcha",
      brandLogo: "/partners/tiny-logo.png",
      type: "video",
      src: "/projects/tiny/tiny-reel-1.mp4",
      poster: "/projects/tiny/poster-1.jpg",
      title: "Artisan Pour & Matcha Ritual",
      subtitle: "Dynamic short-form video emphasizing barista craft and signature beverage details.",
      aspectRatio: "portrait",
      tag: "Content Production",
    },
    {
      id: "bowl-reel-2",
      category: "social-media",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "video",
      src: "/projects/the-bowl/the-bowl-reel-2.mp4",
      poster: "/projects/the-bowl/poster-2.jpg",
      title: "Daily Cafe Rhythm & Flow",
      subtitle: "Capturing the vibrant everyday community flow at The Bowl in Bingin.",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "tiny-landscape",
      category: "content-production",
      brand: "Tiny Cafe Bali",
      brandCategory: "Canggu, Bali · Specialty Coffee & Matcha",
      brandLogo: "/partners/tiny-logo.png",
      type: "video",
      src: "/projects/tiny/tiny-landscape.mp4",
      poster: "/projects/tiny/poster-landscape.jpg",
      title: "Cinematic Cafe Vignette",
      subtitle: "Bespoke landscape video production capturing the minimalist aesthetic and warm ambiance.",
      aspectRatio: "landscape",
      tag: "Video Production",
    },
    {
      id: "forketta-photo-1",
      category: "content-production",
      brand: "Forketta",
      brandCategory: "Sanur, Bali · Italian Dining Experience",
      brandLogo: "/partners/forketta-logo.png",
      type: "image",
      src: "/projects/forketta/forketta-1.jpg",
      title: "Artisan Italian Gastronomy",
      subtitle: "High-resolution editorial photography showcasing handcrafted pasta and culinary passion.",
      aspectRatio: "portrait",
      tag: "Food Photography",
    },
    {
      id: "bowl-reel-3",
      category: "social-media",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "video",
      src: "/projects/the-bowl/the-bowl-sneak-peek.mp4",
      poster: "/projects/the-bowl/poster-sneak-peek.jpg",
      title: "Opening Sneak Peek",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Social Media Management",
    },
    {
      id: "akua-photo-1",
      category: "content-production",
      brand: "Akua Mediterranean",
      brandCategory: "South Kuta, Bali · Beachfront Dining & Lounge",
      brandLogo: "/partners/akua-logo.png",
      type: "image",
      src: "/projects/akua/akua-1.jpg",
      title: "Sunset Refreshments & Mixology",
      subtitle: "Golden hour beverage photography evoking Bali's premier beachfront relaxation.",
      aspectRatio: "portrait",
      tag: "Beverage Photography",
    },
    {
      id: "forketta-photo-4",
      category: "content-production",
      brand: "Forketta",
      brandCategory: "Sanur, Bali · Italian Dining Experience",
      brandLogo: "/partners/forketta-logo.png",
      type: "image",
      src: "/projects/forketta/forketta-4.jpg",
      title: "Evening Dining Allure",
      subtitle: "Intimate dinner ambiance capturing the refined guest dining experience.",
      aspectRatio: "landscape",
      tag: "Lifestyle & Dining",
    },
    {
      id: "tiny-reel-2",
      category: "content-production",
      brand: "Tiny Cafe Bali",
      brandCategory: "Canggu, Bali · Specialty Coffee & Matcha",
      brandLogo: "/partners/tiny-logo.png",
      type: "video",
      src: "/projects/tiny/tiny-reel-2.mp4",
      poster: "/projects/tiny/poster-2.jpg",
      title: "Cafe Corner & Serene Vibes",
      subtitle: "Editorial visual vignette crafted for multi-platform social engagement.",
      aspectRatio: "portrait",
      tag: "Content Production",
    },
    {
      id: "akua-photo-2",
      category: "content-production",
      brand: "Akua Mediterranean",
      brandCategory: "South Kuta, Bali · Beachfront Dining & Lounge",
      brandLogo: "/partners/akua-logo.png",
      type: "image",
      src: "/projects/akua/akua-2.jpg",
      title: "Coastal Cocktail Plating",
      subtitle: "Vibrant tropical mixology styling with refined beach club presentation.",
      aspectRatio: "portrait",
      tag: "Mixology & Craft",
    },
    {
      id: "bowl-reel-4",
      category: "social-media",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "video",
      src: "/projects/the-bowl/the-bowl-skate-vinyl.mp4",
      poster: "/projects/the-bowl/poster-skate-vinyl.jpg",
      title: "Community & Creator Moments",
      subtitle: "Social storytelling built around local creators and health-conscious foodies.",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "forketta-photo-2",
      category: "content-production",
      brand: "Forketta",
      brandCategory: "Sanur, Bali · Italian Dining Experience",
      brandLogo: "/partners/forketta-logo.png",
      type: "image",
      src: "/projects/forketta/forketta-2.jpg",
      title: "Classic Culinary Heritage",
      subtitle: "Curated dish presentation highlighting authentic recipes and Mediterranean roots.",
      aspectRatio: "portrait",
      tag: "Food Photography",
    },
    // --- SOCIAL MEDIA MANAGEMENT: more clients ---
    {
      id: "gili-reel-1",
      category: "social-media",
      brand: "Gili Gili Fast Boat",
      brandCategory: "Kuta, Bali · Fast Boat & Marine Travel",
      brandLogo: "/partners/gili-gili-logo.png",
      type: "video",
      src: "/projects/gili-gili/gili-reel-1.mp4",
      poster: "/projects/gili-gili/poster-1.jpg",
      title: "Gili Gili Fast Boat",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "gili-reel-2",
      category: "social-media",
      brand: "Gili Gili Fast Boat",
      brandCategory: "Kuta, Bali · Fast Boat & Marine Travel",
      brandLogo: "/partners/gili-gili-logo.png",
      type: "video",
      src: "/projects/gili-gili/gili-reel-2.mp4",
      poster: "/projects/gili-gili/poster-2.jpg",
      title: "Gili Gili Fast Boat",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "gili-reel-3",
      category: "social-media",
      brand: "Gili Gili Fast Boat",
      brandCategory: "Kuta, Bali · Fast Boat & Marine Travel",
      brandLogo: "/partners/gili-gili-logo.png",
      type: "video",
      src: "/projects/gili-gili/gili-reel-3.mp4",
      poster: "/projects/gili-gili/poster-3.jpg",
      title: "Gili Gili Fast Boat",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "gili-reel-4",
      category: "social-media",
      brand: "Gili Gili Fast Boat",
      brandCategory: "Kuta, Bali · Fast Boat & Marine Travel",
      brandLogo: "/partners/gili-gili-logo.png",
      type: "video",
      src: "/projects/gili-gili/gili-reel-4.mp4",
      poster: "/projects/gili-gili/poster-4.jpg",
      title: "Gili Gili Fast Boat",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "gili-reel-5",
      category: "social-media",
      brand: "Gili Gili Fast Boat",
      brandCategory: "Kuta, Bali · Fast Boat & Marine Travel",
      brandLogo: "/partners/gili-gili-logo.png",
      type: "video",
      src: "/projects/gili-gili/gili-reel-5.mp4",
      poster: "/projects/gili-gili/poster-5.jpg",
      title: "Gili Gili Fast Boat",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "mangata-reel-1",
      category: "social-media",
      brand: "Mangata Residence",
      brandCategory: "Sanur, Bali · Residence & Stays",
      brandLogo: "/partners/mangata-logo.png",
      type: "video",
      src: "/projects/mangata/mangata-reel-1.mp4",
      poster: "/projects/mangata/poster-1.jpg",
      title: "Mangata Residence",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "mangata-reel-2",
      category: "social-media",
      brand: "Mangata Residence",
      brandCategory: "Sanur, Bali · Residence & Stays",
      brandLogo: "/partners/mangata-logo.png",
      type: "video",
      src: "/projects/mangata/mangata-reel-2.mp4",
      poster: "/projects/mangata/poster-2.jpg",
      title: "Mangata Residence",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "mangata-reel-3",
      category: "social-media",
      brand: "Mangata Residence",
      brandCategory: "Sanur, Bali · Residence & Stays",
      brandLogo: "/partners/mangata-logo.png",
      type: "video",
      src: "/projects/mangata/mangata-reel-3.mp4",
      poster: "/projects/mangata/poster-3.jpg",
      title: "Mangata Residence",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "mangata-reel-4",
      category: "social-media",
      brand: "Mangata Residence",
      brandCategory: "Sanur, Bali · Residence & Stays",
      brandLogo: "/partners/mangata-logo.png",
      type: "video",
      src: "/projects/mangata/mangata-reel-4.mp4",
      poster: "/projects/mangata/poster-4.jpg",
      title: "Mangata Residence",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "bowl-menu",
      category: "social-media",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "video",
      src: "/projects/the-bowl/the-bowl-menu.mp4",
      poster: "/projects/the-bowl/poster-menu.jpg",
      title: "The Bowl Bali",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    {
      id: "bowl-open",
      category: "social-media",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "video",
      src: "/projects/the-bowl/the-bowl-open.mp4",
      poster: "/projects/the-bowl/poster-open.jpg",
      title: "The Bowl Bali",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Social Media Management",
    },
    // --- CONTENT PRODUCTION: more clients ---
    {
      id: "balisabi-christmas",
      category: "content-production",
      brand: "Balisabi",
      brandCategory: "Sanur & Ungasan, Bali · Poké Bowl Bar",
      brandLogo: "/partners/balisabi-logo.png",
      type: "video",
      src: "/projects/balisabi/balisabi-christmas.mp4",
      poster: "/projects/balisabi/poster-christmas.jpg",
      title: "Balisabi",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Content Production",
    },
    {
      id: "balisabi-photo-1",
      category: "content-production",
      brand: "Balisabi",
      brandCategory: "Sanur & Ungasan, Bali · Poké Bowl Bar",
      brandLogo: "/partners/balisabi-logo.png",
      type: "image",
      src: "/projects/balisabi/balisabi-1.jpg",
      title: "Balisabi",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Content Production",
    },
    {
      id: "balisabi-photo-2",
      category: "content-production",
      brand: "Balisabi",
      brandCategory: "Sanur & Ungasan, Bali · Poké Bowl Bar",
      brandLogo: "/partners/balisabi-logo.png",
      type: "image",
      src: "/projects/balisabi/balisabi-2.jpg",
      title: "Balisabi",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Content Production",
    },
    {
      id: "balisabi-photo-3",
      category: "content-production",
      brand: "Balisabi",
      brandCategory: "Sanur & Ungasan, Bali · Poké Bowl Bar",
      brandLogo: "/partners/balisabi-logo.png",
      type: "image",
      src: "/projects/balisabi/balisabi-staff.jpg",
      title: "Balisabi",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Content Production",
    },
    {
      id: "balisabi-photo-4",
      category: "content-production",
      brand: "Balisabi",
      brandCategory: "Sanur & Ungasan, Bali · Poké Bowl Bar",
      brandLogo: "/partners/balisabi-logo.png",
      type: "image",
      src: "/projects/balisabi/balisabi-guests.jpg",
      title: "Balisabi",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Content Production",
    },
    {
      id: "balisabi-photo-5",
      category: "content-production",
      brand: "Balisabi",
      brandCategory: "Sanur & Ungasan, Bali · Poké Bowl Bar",
      brandLogo: "/partners/balisabi-logo.png",
      type: "image",
      src: "/projects/balisabi/balisabi-team.jpg",
      title: "Balisabi",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Content Production",
    },
    {
      id: "akua-photo-3",
      category: "content-production",
      brand: "Akua Mediterranean",
      brandCategory: "South Kuta, Bali · Beachfront Dining & Lounge",
      brandLogo: "/partners/akua-logo.png",
      type: "image",
      src: "/projects/akua/akua-3.jpg",
      title: "Akua Mediterranean",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Menu Photoshoot",
    },
    {
      id: "akua-photo-4",
      category: "content-production",
      brand: "Akua Mediterranean",
      brandCategory: "South Kuta, Bali · Beachfront Dining & Lounge",
      brandLogo: "/partners/akua-logo.png",
      type: "image",
      src: "/projects/akua/akua-4.jpg",
      title: "Akua Mediterranean",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Menu Photoshoot",
    },
    {
      id: "akua-photo-5",
      category: "content-production",
      brand: "Akua Mediterranean",
      brandCategory: "South Kuta, Bali · Beachfront Dining & Lounge",
      brandLogo: "/partners/akua-logo.png",
      type: "image",
      src: "/projects/akua/akua-5.jpg",
      title: "Akua Mediterranean",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Menu Photoshoot",
    },
    {
      id: "akua-photo-6",
      category: "content-production",
      brand: "Akua Mediterranean",
      brandCategory: "South Kuta, Bali · Beachfront Dining & Lounge",
      brandLogo: "/partners/akua-logo.png",
      type: "image",
      src: "/projects/akua/akua-6.jpg",
      title: "Akua Mediterranean",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Menu Photoshoot",
    },
    {
      id: "forketta-photo-5",
      category: "content-production",
      brand: "Forketta",
      brandCategory: "Sanur, Bali · Italian Dining Experience",
      brandLogo: "/partners/forketta-logo.png",
      type: "image",
      src: "/projects/forketta/forketta-5.jpg",
      title: "Forketta",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Menu Photoshoot",
    },
    {
      id: "forketta-photo-6",
      category: "content-production",
      brand: "Forketta",
      brandCategory: "Sanur, Bali · Italian Dining Experience",
      brandLogo: "/partners/forketta-logo.png",
      type: "image",
      src: "/projects/forketta/forketta-6.jpg",
      title: "Forketta",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Menu Photoshoot",
    },
    // --- BRANDING: public brand guideline pages only ---
    {
      id: "loomie-brand-1",
      category: "branding",
      brand: "Loomie",
      brandCategory: "Bali · Family Clothing Brand",
      brandLogo: "/partners/loomie-logo.png",
      type: "image",
      src: "/projects/loomie/loomie-1.jpg",
      title: "Loomie",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    {
      id: "loomie-brand-2",
      category: "branding",
      brand: "Loomie",
      brandCategory: "Bali · Family Clothing Brand",
      brandLogo: "/partners/loomie-logo.png",
      type: "image",
      src: "/projects/loomie/loomie-2.jpg",
      title: "Loomie",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    {
      id: "loomie-brand-3",
      category: "branding",
      brand: "Loomie",
      brandCategory: "Bali · Family Clothing Brand",
      brandLogo: "/partners/loomie-logo.png",
      type: "image",
      src: "/projects/loomie/loomie-3.jpg",
      title: "Loomie",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    {
      id: "loomie-brand-4",
      category: "branding",
      brand: "Loomie",
      brandCategory: "Bali · Family Clothing Brand",
      brandLogo: "/partners/loomie-logo.png",
      type: "image",
      src: "/projects/loomie/loomie-4.jpg",
      title: "Loomie",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    {
      id: "loomie-brand-5",
      category: "branding",
      brand: "Loomie",
      brandCategory: "Bali · Family Clothing Brand",
      brandLogo: "/partners/loomie-logo.png",
      type: "image",
      src: "/projects/loomie/loomie-5.jpg",
      title: "Loomie",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    {
      id: "bowl-brand-1",
      category: "branding",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "image",
      src: "/projects/the-bowl/the-bowl-brand-1.jpg",
      title: "The Bowl Bali",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    {
      id: "bowl-brand-2",
      category: "branding",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "image",
      src: "/projects/the-bowl/the-bowl-brand-2.jpg",
      title: "The Bowl Bali",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    {
      id: "bowl-brand-3",
      category: "branding",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "image",
      src: "/projects/the-bowl/the-bowl-brand-3.jpg",
      title: "The Bowl Bali",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    {
      id: "bowl-brand-4",
      category: "branding",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "image",
      src: "/projects/the-bowl/the-bowl-brand-4.jpg",
      title: "The Bowl Bali",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    {
      id: "bowl-brand-5",
      category: "branding",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "image",
      src: "/projects/the-bowl/the-bowl-brand-5.jpg",
      title: "The Bowl Bali",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    {
      id: "bowl-brand-6",
      category: "branding",
      brand: "The Bowl Bali",
      brandCategory: "Bingin, Bali · Healthy Dining Hub",
      brandLogo: "/partners/the-bowl-logo.png",
      type: "image",
      src: "/projects/the-bowl/the-bowl-brand-6.jpg",
      title: "The Bowl Bali",
      subtitle: "",
      aspectRatio: "landscape",
      tag: "Branding",
    },
    // --- PARTNERSHIP MANAGEMENT: Membumi Project (community event at Tiny Cafe Bali) ---
    {
      id: "membumi-1",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Community flower arrangement at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-1.mp4",
      poster: "/projects/membumi/poster-1.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-2",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Community flower arrangement at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-2.mp4",
      poster: "/projects/membumi/poster-2.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-3",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Community flower arrangement at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-3.mp4",
      poster: "/projects/membumi/poster-3.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-4",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Community flower arrangement at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-4.mp4",
      poster: "/projects/membumi/poster-4.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-5",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Community flower arrangement at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-5.mp4",
      poster: "/projects/membumi/poster-5.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-6",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Community flower arrangement at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-6.mp4",
      poster: "/projects/membumi/poster-6.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-7",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Eco printing workshop at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-7.mp4",
      poster: "/projects/membumi/poster-7.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-8",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Eco printing workshop at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-8.mp4",
      poster: "/projects/membumi/poster-8.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-9",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Eco printing workshop at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-9.mp4",
      poster: "/projects/membumi/poster-9.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-10",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Eco printing workshop at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-10.mp4",
      poster: "/projects/membumi/poster-10.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-11",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Eco printing workshop at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-11.mp4",
      poster: "/projects/membumi/poster-11.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
    {
      id: "membumi-12",
      category: "partnership-management",
      brand: "Membumi Project",
      brandCategory: "Canggu, Bali · Eco printing workshop at Tiny Cafe Bali",
      brandLogo: "/partners/membumi-logo.png",
      type: "video",
      src: "/projects/membumi/membumi-12.mp4",
      poster: "/projects/membumi/poster-12.jpg",
      title: "Membumi Project",
      subtitle: "",
      aspectRatio: "portrait",
      tag: "Partnership Management",
    },
  ];

  const filteredItems = useMemo(() => {
    if (activeTab === "all") return mediaItems;
    return mediaItems.filter((item) => item.category === activeTab);
  }, [activeTab]);

  // Distribute items evenly into 3 columns for Masonry layout on desktop, 2 on tablet, 1 on mobile
  // Masonry: each item goes to the currently shortest column, so the columns end at about the same height
  // (the middle column starts lower because of its top offset).
  const balance = (items: MediaItem[], offsets: number[]) => {
    const cols: MediaItem[][] = offsets.map(() => []);
    const heights = [...offsets];
    const unit = (item: MediaItem) =>
      (item.aspectRatio === "landscape" ? 0.625 : item.aspectRatio === "square" ? 1 : 1.25) + 0.3;
    items.forEach((item) => {
      const i = heights.indexOf(Math.min(...heights));
      cols[i].push(item);
      heights[i] += unit(item);
    });
    return cols;
  };

  const columns3 = useMemo(() => balance(filteredItems, [0, 0.25, 0]), [filteredItems]);

  const selectedItem = selectedIdx !== null ? filteredItems[selectedIdx] : null;
  const columns2 = useMemo(() => balance(filteredItems, [0, 0.2]), [filteredItems]);

  const renderItem = (item: MediaItem) => {
    const globalIndex = filteredItems.findIndex((fi) => fi.id === item.id);
    const isLandscape = item.aspectRatio === "landscape";
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => setSelectedIdx(globalIndex)}
        className="group block w-full text-left"
      >
        <div className={`relative w-full overflow-hidden bg-black ${isLandscape ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
          <img
            src={item.type === "video" ? item.poster : item.src}
            alt={item.brand}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]"
          />
          {item.type === "video" && (
            <span className="absolute bottom-2.5 left-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/70 text-white backdrop-blur-[2px] transition-colors group-hover:border-[#C79B63] group-hover:bg-[#C79B63] group-hover:text-[#171717] sm:bottom-4 sm:left-4 sm:h-10 sm:w-10">
              <Play className="h-3 w-3 translate-x-px fill-current sm:h-3.5 sm:w-3.5" />
            </span>
          )}
        </div>

        <h3 className="mt-2.5 text-sm leading-snug text-neutral-100 transition-colors group-hover:text-[#C79B63] sm:mt-4 sm:text-lg">
          {item.brand}
        </h3>
      </button>
    );
  };


  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + filteredItems.length) % filteredItems.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % filteredItems.length);
  };

  const tabs: { key: CategoryFilter; label: string; count: number }[] = [
    { key: "all", label: "All work", count: mediaItems.length },
    {
      key: "social-media",
      label: "Social media management",
      count: mediaItems.filter((m) => m.category === "social-media").length,
    },
    {
      key: "content-production",
      label: "Content production",
      count: mediaItems.filter((m) => m.category === "content-production").length,
    },
    {
      key: "branding",
      label: "Branding",
      count: mediaItems.filter((m) => m.category === "branding").length,
    },
    {
      key: "partnership-management",
      label: "Partnership management",
      count: mediaItems.filter((m) => m.category === "partnership-management").length,
    },
  ];

  return (
    <section className="bg-[#171717] py-24 text-[#F3EFE7] sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Header */}
        <div className="grid gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel>Portfolio</SectionLabel>
          </div>
          <div className="lg:col-span-5">
            <LineReveal
              as="h2"
              className="text-[2.4rem] leading-[1.05] tracking-[-0.02em] sm:text-6xl"
              segments={[{ t: "Selected " }, { t: "projects", gold: true }]}
            />
          </div>
          <div className="lg:col-span-4 lg:pt-3">
            <LineReveal
              as="p"
              className="text-[15px] leading-relaxed text-neutral-400"
              text="Real-world documentation of our branding, partnership management, social media management and content production for hospitality and lifestyle brands in Bali."
            />
          </div>
        </div>

        {/* Filters: plain text tabs */}
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3" role="tablist">
          {tabs.map((t) => {
            const on = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActiveTab(t.key)}
                className={`relative pb-2 text-[15px] transition-colors ${
                  on ? "text-white" : "text-neutral-500 hover:text-neutral-200"
                }`}
              >
                {t.label}
                <sup className="ml-1 text-[10px] text-[#C79B63]">{t.count}</sup>
                <span
                  className={`absolute inset-x-0 bottom-0 h-px origin-left bg-[#C79B63] transition-transform duration-500 ${
                    on ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Masonry gallery: 2 columns on phones and tablets, 3 on desktop */}
        <div className="mt-10 grid grid-cols-2 items-start gap-x-3 sm:mt-12 sm:gap-x-6 lg:hidden">
          {columns2.map((col, colIdx) => (
            <div key={colIdx} className={`flex flex-col gap-7 sm:gap-12 ${colIdx === 1 ? "pt-10 sm:pt-16" : ""}`}>
              {col.map(renderItem)}
            </div>
          ))}
        </div>
        <div className="mt-12 hidden grid-cols-3 items-start gap-x-6 lg:grid">
          {columns3.map((col, colIdx) => (
            <div key={colIdx} className={`flex flex-col gap-12 ${colIdx === 1 ? "pt-20" : ""}`}>
              {col.map(renderItem)}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[120] flex flex-col bg-[#0F0F0E]/97 text-[#F3EFE7]"
          onClick={() => setSelectedIdx(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-10" onClick={(e) => e.stopPropagation()}>
            <div>
              <h4 className="text-lg">{selectedItem.brand}</h4>
              <p className="mt-1 text-xs text-neutral-500">{selectedItem.brandCategory}</p>
            </div>
            <div className="flex items-center gap-5">
              <span className="hidden text-xs tabular-nums text-neutral-500 sm:inline">
                {String((selectedIdx ?? 0) + 1).padStart(2, "0")} / {String(filteredItems.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:border-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-4 hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:border-white sm:flex sm:left-8"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            {selectedItem.type === "video" ? (
              <video
                key={selectedItem.src}
                src={selectedItem.src}
                controls
                autoPlay
                playsInline
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <img key={selectedItem.src} src={selectedItem.src} alt={selectedItem.brand} className="max-h-full max-w-full object-contain" />
            )}
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-4 hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:border-white sm:flex sm:right-8"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="flex items-center justify-between px-5 py-5 sm:hidden" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={handlePrev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-xs tabular-nums text-neutral-400">
              {String((selectedIdx ?? 0) + 1).padStart(2, "0")} / {String(filteredItems.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="hidden py-6 sm:block" />
        </div>
      )}
    </section>
  );
}
