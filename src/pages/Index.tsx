import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import AIStudio from "@/components/sections/AIStudio";
import ServicesGrid from "@/components/sections/ServicesGrid";
import TechEcosystem from "@/components/sections/TechEcosystem";
import ArchitectureFlow from "@/components/sections/ArchitectureFlow";
import DevProcess from "@/components/sections/DevProcess";
import Differentiators from "@/components/sections/Differentiators";
import Solutions from "@/components/sections/Solutions";
import FounderVision from "@/components/sections/FounderVision";
import Insights from "@/components/sections/Insights";
import ContactSection from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <AIStudio />
      <ServicesGrid />
      <TechEcosystem />
      <ArchitectureFlow />
      <DevProcess />
      <Differentiators />
      <Solutions />
      <FounderVision />
      <Insights />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
