"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectVisualType } from "@/data/portfolio";
import { PORTFOLIO_COPY } from "@/data/translations";

interface ProjectVisualProps {
  type: ProjectVisualType;
  variant?: "card" | "modal";
}

export default function ProjectVisual({
  type,
  variant = "card",
}: ProjectVisualProps) {
  const { lang } = useLanguage();
  const visual = PORTFOLIO_COPY[lang].projectVisuals[type];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F5F3EF]">
      <Image
        src={visual.src}
        alt={visual.alt}
        fill
        sizes={
          variant === "modal"
            ? "(max-width: 768px) 100vw, 672px"
            : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        }
        className={`object-cover ${visual.objectPosition} ${
          variant === "card"
            ? "transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            : ""
        }`}
      />

      {/* Very subtle bottom gradient for badge legibility without obscuring artwork */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t ${
          visual.isLiveApp
            ? "from-[#181D24]/35 via-[#181D24]/10 to-transparent"
            : "from-[#181D24]/45 via-[#181D24]/12 to-transparent"
        }`}
      />

      {/* Minimal crisp category/tag chip */}
      <div className="pointer-events-none absolute bottom-3 left-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#181D24]/75 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-white backdrop-blur-xs">
          {visual.isLiveApp && (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            />
          )}
          <span>{visual.badge}</span>
        </span>
      </div>
    </div>
  );
}
