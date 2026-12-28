"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCheck,
  Database,
  Flame,
  Wrench,
} from "lucide-react";
import { EXPERTISE_CARDS, type ExpertiseCard } from "@/data/portfolio";

const CARD_ICONS: Record<ExpertiseCard["icon"], typeof Wrench> = {
  Wrench,
  Flame,
  ClipboardCheck,
  Database,
};

export function ExpertiseCarousel() {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const scrollToCard = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(EXPERTISE_CARDS.length - 1, nextIdx));
    setActiveIndex(clamped);
    const cardEl = cardRefs.current[clamped];
    if (cardEl && trackRef.current) {
      const track = trackRef.current;
      const offset =
        cardEl.offsetLeft - track.offsetLeft - (track.clientWidth < 640 ? 16 : 24);
      track.scrollTo({
        left: Math.max(0, offset),
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    const next = activeIndex === 0 ? EXPERTISE_CARDS.length - 1 : activeIndex - 1;
    scrollToCard(next);
  };

  const handleNext = () => {
    const next = activeIndex === EXPERTISE_CARDS.length - 1 ? 0 : activeIndex + 1;
    scrollToCard(next);
  };

  return (
    <section
      id="expertise"
      className="scroll-mt-24 relative bg-[#0F1B29] navy-texture text-white py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Row: Left Title + Right Description & Prev/Next Controls */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-12 border-b border-white/10"
        >
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C89B4B]">
              02 // CORE EXPERTISE
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] text-white leading-tight">
              Trusted Expertise
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-5 lg:max-w-xl">
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300">
              Empat pilar spesialisasi yang saya jalankan untuk menjamin fasilitas,
              proses sterilisasi, sistem mutu, dan data validasi siap menghadapi
              inspeksi GMP.
            </p>

            {/* Prev / Next Navigation Buttons */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs text-slate-400 mr-1">
                0{activeIndex + 1} / 0{EXPERTISE_CARDS.length}
              </span>
              <button
                type="button"
                id="expertise-prev-btn"
                aria-label="Keahlian sebelumnya"
                onClick={handlePrev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-white transition-all duration-200 hover:border-[#C89B4B] hover:bg-[#C89B4B] hover:text-[#0F1B29] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B4B]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                id="expertise-next-btn"
                aria-label="Keahlian berikutnya"
                onClick={handleNext}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C89B4B] bg-[#C89B4B] text-[#0F1B29] transition-all duration-200 hover:bg-[#D8AD5E] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Horizontal Scrollable / Editorial Alternating Cards */}
        <div className="relative mt-10">
          <div
            ref={trackRef}
            className="flex gap-5 sm:gap-6 overflow-x-auto pb-4 pr-8 sm:pr-12 snap-x snap-mandatory no-scrollbar"
            role="region"
            aria-label="Carousel keahlian inti"
          >
          {EXPERTISE_CARDS.map((card, idx) => {
            const Icon = CARD_ICONS[card.icon];
            const isDarkActive = idx === activeIndex;

            return (
              <motion.article
                key={card.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                onClick={() => scrollToCard(idx)}
                id={`expertise-card-${card.id}`}
                className={`snap-start shrink-0 w-[86vw] sm:w-[370px] lg:w-[395px] rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer border ${
                  isDarkActive
                    ? "bg-[#152538] border-[#C89B4B] text-white shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                    : "bg-[#FFFFFF] border-white/15 text-[#111827] shadow-[0_14px_34px_rgba(0,0,0,0.22)]"
                }`}
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-current/10">
                    <div>
                      <span
                        className={`font-mono text-xs font-bold tracking-[0.14em] ${
                          isDarkActive ? "text-[#C89B4B]" : "text-[#9A6F22]"
                        }`}
                      >
                        {card.number}
                      </span>
                      <p
                        className={`mt-1 font-mono text-[10px] uppercase tracking-[0.16em] ${
                          isDarkActive ? "text-slate-400" : "text-[#4B5563]"
                        }`}
                      >
                        {card.category}
                      </p>
                    </div>

                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isDarkActive
                          ? "border-[#C89B4B]/50 bg-[#C89B4B]/15 text-[#C89B4B]"
                          : "border-slate-200 bg-[#F5F7FA] text-[#0F1B29]"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.85} />
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <h3
                    className={`text-xl sm:text-[1.35rem] font-extrabold tracking-[-0.02em] leading-snug ${
                      isDarkActive ? "text-white" : "text-[#111827]"
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-[1.7] ${
                      isDarkActive ? "text-slate-300" : "text-[#4B5563]"
                    }`}
                  >
                    {card.summary}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="mt-5 space-y-2.5">
                    {card.highlights.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed ${
                          isDarkActive ? "text-slate-200" : "text-[#1F2937]"
                        }`}
                      >
                        <Check
                          className={`h-3.5 w-3.5 mt-1 shrink-0 ${
                            isDarkActive ? "text-[#C89B4B]" : "text-[#9A6F22]"
                          }`}
                          strokeWidth={2.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Tags */}
                <div className="mt-7 pt-5 border-t border-current/10 flex flex-wrap gap-1.5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold ${
                        isDarkActive
                          ? "bg-[#C89B4B]/18 text-[#E8C582] border border-[#C89B4B]/35"
                          : "bg-[#F5F7FA] text-[#0F1B29] border border-slate-200"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
          </div>
          <div
            className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0F1B29] to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Dot Indicators */}
        <div className="mt-6 flex items-center justify-center sm:justify-start gap-2">
          {EXPERTISE_CARDS.map((card, idx) => (
            <button
              key={card.id}
              type="button"
              aria-label={`Pilih kartu ${card.title}`}
              onClick={() => scrollToCard(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-10 bg-[#C89B4B]"
                  : "w-3 bg-white/25 hover:bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
