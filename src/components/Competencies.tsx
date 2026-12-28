import {
  BarChart3,
  ClipboardCheck,
  Flame,
  ShieldCheck,
  SlidersHorizontal,
  Wind,
} from "lucide-react";
import { COMPETENCIES, type CompetencyItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ICONS: Record<CompetencyItem["icon"], typeof ClipboardCheck> = {
  ClipboardCheck,
  Flame,
  Wind,
  ShieldCheck,
  SlidersHorizontal,
  BarChart3,
};

export function Competencies() {
  return (
    <section
      id="kompetensi"
      className="scroll-mt-20 border-b border-[#C8B48A]/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Kompetensi Utama"
            title="Cakupan Keahlian Validasi Farmasi & Pengolahan Data"
            description="Enam pilar praktik yang memadukan kedisiplinan kualifikasi GMP di lapangan, ketelitian kimia analitik, serta kapabilitas sistem informasi modern."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {COMPETENCIES.map((item, idx) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.index} delayMs={idx * 55}>
                <article className="group h-full flex flex-col justify-between border border-[#C8B48A]/75 bg-[#FBF8F2] p-6 sm:p-7 transition-all duration-200 hover:border-[#1E3B2F]/60 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_rgba(200,180,138,0.3)]">
                  <div>
                    <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#C8B48A]/45">
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#7F8C6A]">
                          {item.index}
                        </span>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C6E63]">
                          {item.category}
                        </p>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C8B48A]/75 bg-[#F5F0E6] text-[#1E3B2F] transition-colors group-hover:border-[#1E3B2F] group-hover:bg-[#1E3B2F] group-hover:text-[#F5F0E6]">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold tracking-[-0.015em] text-[#1E3B2F] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.7] text-[#324A3F]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C8B48A]/35 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#ECE4D5]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-[#1E3B2F]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
