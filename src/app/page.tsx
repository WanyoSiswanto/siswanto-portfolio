import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { SelectedWorks } from "@/components/SelectedWorks";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-paper)]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ExpertiseSection />
        <SelectedWorks />
      </main>
      <Footer />
    </div>
  );
}
