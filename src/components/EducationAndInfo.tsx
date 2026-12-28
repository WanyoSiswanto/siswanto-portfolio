import { GraduationCap, UserCheck } from "lucide-react";
import { ADDITIONAL_INFO, EDUCATION_LIST } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function EducationAndInfo() {
  return (
    <section
      id="pendidikan"
      className="scroll-mt-20 border-b border-[#C8B48A]/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Pendidikan & Informasi Tambahan"
            title="Latar Belakang Akademik & Kesiapan Kerja"
            description="Perpaduan pendidikan kimia analitik, pelatihan analitik data, dan S1 Teknik Informatika yang menunjang ketelitian kerja di fasilitas farmasi."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Formal Education & Training */}
          <Reveal className="lg:col-span-7">
            <div className="h-full border border-[#C8B48A] bg-[#FBF8F2] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-[#C8B48A]/55">
                <GraduationCap className="h-4 w-4 text-[#7F8C6A]" strokeWidth={1.9} />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3B2F]">
                  Pendidikan Formal &amp; Pelatihan
                </h3>
              </div>

              <div className="space-y-6 divide-y divide-[#C8B48A]/40">
                {EDUCATION_LIST.map((edu) => (
                  <div key={edu.degree} className="pt-6 first:pt-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base sm:text-lg font-bold text-[#1E3B2F]">
                        {edu.degree}
                      </h4>
                      <span className="font-mono text-xs font-semibold text-[#7F8C6A] bg-[#ECE4D5]/85 px-2.5 py-0.5">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#324A3F]">
                      {edu.institution}{" "}
                      <span className="font-normal text-[#5C6E63]">
                        · {edu.location}
                      </span>
                    </p>
                    <p className="mt-2.5 text-xs sm:text-[13.5px] leading-[1.7] text-[#42584D]">
                      {edu.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Additional Information */}
          <Reveal delayMs={80} className="lg:col-span-5">
            <div className="h-full border border-[#C8B48A] bg-[#FBF8F2] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-[#C8B48A]/55">
                <UserCheck className="h-4 w-4 text-[#7F8C6A]" strokeWidth={1.9} />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3B2F]">
                  Informasi Tambahan
                </h3>
              </div>

              <dl className="space-y-5 divide-y divide-[#C8B48A]/40">
                {ADDITIONAL_INFO.map((item) => (
                  <div key={item.label} className="pt-5 first:pt-0">
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#7F8C6A]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm sm:text-[15px] font-bold text-[#1E3B2F]">
                      {item.value}
                    </dd>
                    <dd className="mt-1.5 text-xs leading-relaxed text-[#42584D]">
                      {item.note}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
