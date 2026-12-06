import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import DashboardSection from "@/components/DashboardSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import TechSpace from "@/components/three/TechSpace";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <TechSpace />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <DashboardSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
