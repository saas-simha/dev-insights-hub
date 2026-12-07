import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import ProjectsSection from "@/components/ProjectsSection";
import LabsSection from "@/components/LabsSection";
import TrainingSection from "@/components/TrainingSection";
import GsrSection from "@/components/GsrSection";
import JournalSection from "@/components/JournalSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { scrollToSection } from "@/lib/scroll";
import { profile } from "@/content/profile";

const Index = () => {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = `${profile.name} — MuleSoft Developer`;
  }, []);

  // Arriving from another page with /#section: scroll there once rendered.
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const raf = requestAnimationFrame(() => scrollToSection(id));
    return () => cancelAnimationFrame(raf);
  }, [hash]);

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        {/* Skills and work first, then the person behind them. */}
        <HeroSection />
        <ExpertiseSection />
        <ProjectsSection />
        <LabsSection />
        <ExperienceSection />
        <AboutSection />
        <TrainingSection />
        <GsrSection />
        <JournalSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
