import { METRICS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function MetricsBar() {
  return (
    <section
      aria-label="Ringkasan pencapaian utama"
      className="border-b border-[#C8B48A]/55 bg-[#ECE4D5]/50"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {METRICS.map((metric, idx) => (
            <Reveal key={metric.code} delayMs={idx * 60}>
              <div className="h-full border border-[#C8B48A]/75 bg-[#FBF8F2] p-5 sm:p-6 transition-colors duration-200 hover:border-[#1E3B2F]/55">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#7F8C6A]">
                    {metric.code}
                  </span>
                  <span
                    className="h-1.5 w-1.5 bg-[#C8B48A]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 font-mono text-2xl sm:text-[1.65rem] font-bold tracking-[-0.03em] text-[#1E3B2F] leading-tight">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#1E3B2F]">
                  {metric.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#42584D]">
                  {metric.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
