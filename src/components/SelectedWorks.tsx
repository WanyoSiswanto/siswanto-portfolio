"use client";

import { useEffect, useState } from "react";
import { WORK_ROWS, type WorkRow } from "@/data/portfolio";

export function SelectedWorks() {
  const [selected, setSelected] = useState<WorkRow | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="karya" className="bg-[var(--color-paper)] pb-16 sm:pb-22 lg:pb-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="rule-heavy pt-8 sm:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-end mb-10 sm:mb-12">
            <h2 className="lg:col-span-7 editorial-display text-[clamp(2.35rem,4.4vw,3.5rem)] leading-[0.98]">
              Karya dan perjalanan karier
            </h2>
            <p className="lg:col-span-5 text-[17px] leading-[1.55] text-[var(--color-ink-2)]">
              Pilih setiap baris untuk membaca rincian tanggung jawab, cakupan
              pengujian, dan catatan teknisnya.
            </p>
          </div>

          {/* Desktop & Mobile Responsive Editorial Ruled Table */}
          <div className="w-full">
            <div className="hidden md:grid md:grid-cols-12 gap-6 pb-3.5 rule-table-head editorial-ui text-sm text-[var(--color-muted)]">
              <div className="col-span-6 whitespace-nowrap">
                Peran atau inisiatif
              </div>
              <div className="col-span-3 whitespace-nowrap">Bidang</div>
              <div className="col-span-3 text-right whitespace-nowrap">
                Periode
              </div>
            </div>

            <div className="border-t-2 md:border-t-0 border-[var(--color-ink)] divide-y divide-[var(--color-rule)] border-b border-b-[var(--color-rule)]">
              {WORK_ROWS.map((row) => (
                <button
                  key={row.id}
                  id={`work-row-${row.id}`}
                  type="button"
                  onClick={() => setSelected(row)}
                  className="group w-full text-left py-6 px-2 sm:px-3 -mx-2 sm:-mx-3 transition-[background-color] duration-150 hover:bg-[var(--color-paper-2)] cursor-pointer"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-baseline">
                    <div className="md:col-span-6">
                      <span className="editorial-display block text-[1.5rem] sm:text-[1.8rem] leading-[1.06] group-hover:text-[var(--color-accent)] transition-[color] duration-150">
                        {row.title}
                      </span>
                      <span className="mt-1 block text-[15px] text-[var(--color-ink-2)]">
                        {row.role}
                      </span>
                    </div>

                    <div className="md:col-span-3 editorial-ui text-[15px] text-[var(--color-muted)]">
                      {row.field}
                    </div>

                    <div className="md:col-span-3 flex items-baseline justify-between md:justify-end gap-4">
                      <span className="editorial-ui text-[15px] text-[var(--color-ink)]">
                        {row.period}
                      </span>
                      <span className="editorial-ui text-sm editorial-link md:hidden">
                        Rincian
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sharp Square Editorial Detail Sheet */}
      {selected ? (
        <div
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-sheet-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[var(--color-ink)]/65 p-0 sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[var(--color-paper)] border-t-4 border-[var(--color-ink)] sm:border sm:border-t-4 p-6 sm:p-10"
          >
            <div className="flex items-start justify-between gap-6 pb-6 border-b border-[var(--color-rule)]">
              <div>
                <p className="editorial-ui text-sm text-[var(--color-muted)]">
                  {selected.field}, {selected.period}
                </p>
                <h3
                  id="work-sheet-title"
                  className="editorial-display mt-2 text-[1.9rem] sm:text-[2.3rem] leading-[1.02]"
                >
                  {selected.title}
                </h3>
                <p className="editorial-ui mt-1.5 text-[15px] text-[var(--color-ink-2)]">
                  {selected.role}
                </p>
              </div>

              <button
                type="button"
                id="work-modal-close"
                aria-label="Tutup rincian"
                onClick={() => setSelected(null)}
                className="editorial-ui h-10 px-3.5 shrink-0 border border-[var(--color-ink)] bg-transparent text-sm text-[var(--color-ink)] cursor-pointer transition-[background-color,color] duration-150 hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
              >
                Tutup
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <p className="text-[17px] sm:text-[18px] leading-[1.65] text-[var(--color-ink)]">
                {selected.summary}
              </p>

              {selected.disclaimer ? (
                <div className="bg-[var(--color-paper-2)] border-l-[3px] border-[var(--color-accent)] p-4 sm:p-5">
                  <p className="text-[15px] leading-[1.6] text-[var(--color-ink)]">
                    {selected.disclaimer}
                  </p>
                </div>
              ) : null}

              <div>
                <h4 className="editorial-ui text-sm text-[var(--color-muted)] pb-2 border-b border-[var(--color-rule)]">
                  Rincian pelaksanaan
                </h4>
                <ul className="mt-3 divide-y divide-[var(--color-rule)]">
                  {selected.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="py-3 text-[16px] leading-[1.6] text-[var(--color-ink-2)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {selected.topics ? (
                <div>
                  <h4 className="editorial-ui text-sm text-[var(--color-muted)] pb-2 border-b border-[var(--color-rule)]">
                    Topik seri edukasi
                  </h4>
                  <dl className="mt-2 divide-y divide-[var(--color-rule)]">
                    {selected.topics.map((topic) => (
                      <div key={topic.title} className="py-3">
                        <dt className="editorial-ui text-[15px] text-[var(--color-ink)]">
                          {topic.title}
                        </dt>
                        <dd className="mt-1 text-[15px] leading-[1.55] text-[var(--color-ink-2)]">
                          {topic.note}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              <div className="pt-5 border-t border-[var(--color-rule-2)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="editorial-ui text-xs text-[var(--color-muted)]">
                    Acuan dan perangkat
                  </p>
                  <p className="text-[15px] text-[var(--color-ink)] mt-0.5">
                    {selected.standards}.
                  </p>
                </div>

                {selected.externalLink ? (
                  <a
                    href={selected.externalLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial btn-editorial-secondary shrink-0"
                  >
                    {selected.externalLink.label}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
