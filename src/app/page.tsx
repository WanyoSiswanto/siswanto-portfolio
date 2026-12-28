import { Competencies } from "@/components/Competencies";
import { EducationAndInfo } from "@/components/EducationAndInfo";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ItInnovation } from "@/components/ItInnovation";
import { MetricsBar } from "@/components/MetricsBar";
import { Navbar } from "@/components/Navbar";
import { ValidationScopeTabs } from "@/components/ValidationScopeTabs";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E6] text-[#1E3B2F]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MetricsBar />
        <Competencies />
        <ExperienceTimeline />
        <ValidationScopeTabs />
        <ItInnovation />
        <EducationAndInfo />
      </main>
      <Footer />
    </div>
  );
}
