interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex items-center gap-3 mb-3.5">
        <span className="font-mono text-xs font-semibold tracking-widest text-[#7F8C6A]">
          {index}
        </span>
        <span className="h-px w-8 bg-[#C8B48A]" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C6E63]">
          {eyebrow}
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
        <h2 className="lg:col-span-7 text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-[-0.025em] text-[#1E3B2F] leading-[1.2]">
          {title}
        </h2>
        {description ? (
          <p className="lg:col-span-5 text-sm sm:text-[15px] leading-relaxed text-[#42584D]">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
