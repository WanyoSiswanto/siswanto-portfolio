import { Briefcase, Calendar, Check } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ExperienceTimeline() {
  return (
    <section
      id="pengalaman"
      className="scroll-mt-20 border-b border-[#C8B48A]/55 bg-[#ECE4D5]/38 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Pengalaman Kerja"
            title="Rekam Jejak Profesional di Industri Manufaktur Farmasi"
            description="Lebih dari satu dekade menangani kualifikasi peralatan steril dan non-steril, ruang bersih, utilitas kritis, hingga sistem dokumentasi GMP."
          />
        </Reveal>

        <div className="relative">
          {/* Vertical rail on desktop/tablet */}
          <div
            className="hidden sm:block absolute left-[15px] top-3 bottom-3 w-px bg-[#C8B48A]"
            aria-hidden="true"
          />

          <div className="space-y-7 sm:space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.id} delayMs={idx * 75}>
                <article className="relative sm:pl-12">
                  {/* Timeline node */}
                  <div
                    className={`hidden sm:flex absolute left-0 top-7 h-[31px] w-[31px] items-center justify-center border ${
                      exp.isCurrent
                        ? "border-[#1E3B2F] bg-[#1E3B2F] text-[#F5F0E6]"
                        : "border-[#C8B48A] bg-[#FBF8F2] text-[#1E3B2F]"
                    }`}
                    aria-hidden="true"
                  >
                    <span className="font-mono text-[10px] font-bold">
                      0{EXPERIENCES.length - idx}
                    </span>
                  </div>

                  <div className="border border-[#C8B48A]/80 bg-[#FBF8F2] p-6 sm:p-8 transition-colors duration-200 hover:border-[#1E3B2F]/55">
                    {/* Header row */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-5 mb-5 border-b border-[#C8B48A]/45">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl sm:text-[1.35rem] font-bold tracking-[-0.02em] text-[#1E3B2F]">
                            {exp.company}
                          </h3>
                          {exp.isCurrent ? (
                            <span className="border border-[#1E3B2F] bg-[#1E3B2F] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F5F0E6]">
                              Posisi Saat Ini
                            </span>
                          ) : null}
                        </div>
                        <div className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-[#7F8C6A]">
                          <Briefcase className="h-3.5 w-3.5" strokeWidth={1.8} />
                          <span>{exp.role}</span>
                        </div>
                      </div>

                      <div className="flex flex-col md:items-end gap-1 shrink-0">
                        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1E3B2F] bg-[#ECE4D5]/80 px-3 py-1 border border-[#C8B48A]/65">
                          <Calendar className="h-3.5 w-3.5 text-[#7F8C6A]" strokeWidth={1.8} />
                          <span>{exp.period}</span>
                        </div>
                        <span className="font-mono text-[11px] text-[#5C6E63]">
                          Durasi: {exp.duration}
                        </span>
                      </div>
                    </div>

                    {/* Focus summary */}
                    <p className="text-sm font-medium text-[#1E3B2F]/90 mb-4">
                      {exp.focus}
                    </p>

                    {/* Responsibilities */}
                    <ul className="space-y-2.5">
                      {exp.responsibilities.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-[1.7] text-[#324A3F]"
                        >
                          <Check
                            className="h-4 w-4 mt-1 shrink-0 text-[#7F8C6A]"
                            strokeWidth={2.2}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technical / Testing Badges */}
                    <div className="mt-6 pt-5 border-t border-[#C8B48A]/35 flex flex-wrap gap-2">
                      {exp.badges.map((badge) => (
                        <span
                          key={badge}
                          className="border border-[#C8B48A]/75 bg-[#F5F0E6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1E3B2F]"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
