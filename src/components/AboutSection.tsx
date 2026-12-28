import { PROFILE_LEDGER } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="profil" className="bg-[var(--color-paper)] py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="rule-heavy pt-8 sm:pt-10">
          <h2 className="editorial-display text-[clamp(2.35rem,4.4vw,3.5rem)] leading-[0.98]">
            Profil dan latar belakang
          </h2>

          {/* Editorial Standfirst Statement across 10 columns */}
          <p className="editorial-standfirst mt-7 sm:mt-9 text-[clamp(1.35rem,2.4vw,2.05rem)] max-w-[42ch]">
            Setiap protokol validasi berdiri di atas bukti yang tertelusur, dari
            pemetaan panas autoclave hingga baris kueri SQL.
          </p>

          <div className="mt-10 sm:mt-12 pt-10 border-t border-[var(--color-rule)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Running Editorial Prose */}
            <div className="lg:col-span-7 space-y-5 max-w-[65ch] text-[17px] sm:text-[18px] leading-[1.68] text-[var(--color-ink-2)]">
              <p>
                Sejak 2014 saya bekerja di lini validasi dan kualifikasi
                manufaktur farmasi, mulai dari PT Rohto Laboratories Indonesia,
                PT Meprofarm, hingga kini di PT Holi Pharma. Fokus harian saya
                mencakup penyusunan protokol, eksekusi IQ, OQ, PQ, validasi
                proses dan sterilisasi termasuk Media Fill, pengendalian
                kalibrasi, serta investigasi akar masalah bersama Quality
                Assurance, Engineering, Produksi, dan vendor.
              </p>
              <p>
                Latar belakang Analis Kimia dari SMK Chemica Bandung saya
                perkuat dengan gelar S1 Teknik Informatika dari Universitas
                Komputer Indonesia pada November 2025 serta pelatihan Data
                Analyst di Refocus Academy. Kombinasi ini saya gunakan untuk
                mendukung Computer System Validation dan pengolahan data
                pengukuran memakai SQL, Python, dan Microsoft Excel.
              </p>
            </div>

            {/* Structured Semantic Metadata Ledger */}
            <dl className="lg:col-span-5 divide-y divide-[var(--color-rule)] border-t border-b border-[var(--color-rule)] lg:border-t-0">
              {PROFILE_LEDGER.map((entry) => (
                <div
                  key={entry.term}
                  className="py-4 first:lg:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 editorial-ui text-sm text-[var(--color-muted)]">
                    {entry.term}
                  </dt>
                  <dd className="sm:col-span-8 text-[16px] leading-[1.55] text-[var(--color-ink)]">
                    {entry.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
