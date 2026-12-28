import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SelectedWorks from "@/components/SelectedWorks";
import AboutSection from "@/components/AboutSection";
import CareerSection from "@/components/CareerSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#F5F3EF] text-[#181D24]">
        <Navbar />
        <main>
          <Hero />
          <SelectedWorks />
          <AboutSection />
          <CareerSection />
          <ExpertiseSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
