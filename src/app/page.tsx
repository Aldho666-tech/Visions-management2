"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import HomeIntro from "@/components/home/HomeIntro";
import HomeWhy from "@/components/home/HomeWhy";
import HomeServices from "@/components/home/HomeServices";
import HomePartners from "@/components/home/HomePartners";
// import HomeProcess from "@/components/home/HomeProcess";
import HomePhilosophy from "@/components/home/HomePhilosophy";
import HomeContact from "@/components/home/HomeContact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";

// Modals load only when first opened
const ProjectModal = dynamic(() => import("@/components/Modals/ProjectModal"), { ssr: false });
const TalentModal = dynamic(() => import("@/components/Modals/TalentModal"), { ssr: false });

export default function Home() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("Branding");
  const [talentModalOpen, setTalentModalOpen] = useState(false);

  const openProject = (serviceName?: string) => {
    if (serviceName) setSelectedService(serviceName);
    setProjectModalOpen(true);
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <SmoothScroll>
    <main className="relative min-h-screen bg-[#171717]">
      <Navbar onOpenProjectModal={() => setProjectModalOpen(true)} onOpenTalentModal={() => setTalentModalOpen(true)} />

      {/* Banner kept exactly as before */}
      <HeroSection onExploreWork={() => scrollTo("about")} onStartProject={() => openProject()} />

      <HomeIntro />
      <HomeWhy />
      <HomeServices onOpenProjectModal={openProject} />
      <HomePartners />
      {/* "How the partnership works" hidden for now (client request) */}
      {/* <HomeProcess /> */}
      <HomePhilosophy />
      <HomeContact onOpenProjectModal={() => openProject()} />
      <Footer onOpenProjectModal={openProject} onOpenTalentModal={() => setTalentModalOpen(true)} />

      {projectModalOpen && (
        <ProjectModal isOpen={projectModalOpen} onClose={() => setProjectModalOpen(false)} initialService={selectedService} />
      )}
      {talentModalOpen && <TalentModal isOpen={talentModalOpen} onClose={() => setTalentModalOpen(false)} />}
    </main>
    </SmoothScroll>
  );
}
