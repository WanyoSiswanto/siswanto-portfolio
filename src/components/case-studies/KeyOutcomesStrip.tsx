"use client";

import { CheckCircle2 } from "lucide-react";

interface KeyOutcomesStripProps {
  label: string;
  items: string[];
}

export default function KeyOutcomesStrip({
  label,
  items,
}: KeyOutcomesStripProps) {
  return (
    <div className="mt-6 rounded-2xl border border-[#4F56B8]/20 bg-[#FAF9F6] p-5 sm:p-6">
      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#4F56B8]">
        {label}
      </p>
      <ul className="mt-3.5 grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-5">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[#181D24]"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#4F56B8]"
              strokeWidth={1.85}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
