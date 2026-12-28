import { AboutSection } from "@/components/AboutSection";
import { ExpertiseCarousel } from "@/components/ExpertiseCarousel";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { SelectedWorks } from "@/components/SelectedWorks";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="min-h-screen flex flex-col bg-[#0F1B29]">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <AboutSection />
          <ExpertiseCarousel />
          <SelectedWorks />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
