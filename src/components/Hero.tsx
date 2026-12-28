import { KEY_FIGURES, PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="top" className="bg-[var(--color-paper)]">
      {/* Main Stage Hero */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Columns 1-7: Single-weight, single-colour condensed display head + one standfirst + control pair */}
          <div className="lg:col-span-7 lg:pb-4">
            <h1 className="editorial-display text-[clamp(2.9rem,6vw,5.25rem)] leading-[0.94]">
              Validasi farmasi yang tahan uji audit.
            </h1>

            <p className="editorial-standfirst mt-6 sm:mt-7 text-[1.25rem] sm:text-[1.45rem] lg:text-[1.6rem] max-w-[34ch]">
              Dua belas tahun menjaga kepatuhan GMP, kualifikasi peralatan, dan
              data SQL.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.cvHref}
                download="CV-Siswanto-Validation-Qualification.pdf"
                id="hero-cta-cv"
                className="btn-editorial btn-editorial-primary"
              >
                Unduh CV
              </a>
              <a
                href="#kontak"
                id="hero-cta-contact"
                className="btn-editorial btn-editorial-secondary"
              >
                Hubungi Siswanto
              </a>
            </div>

            <div className="mt-10 sm:mt-12 pt-5 border-t border-[var(--color-rule)] grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              <div>
                <p className="editorial-ui text-sm text-[var(--color-ink)]">
                  {PROFILE.currentOrg}
                </p>
                <p className="text-sm text-[var(--color-muted)] mt-0.5">
                  {PROFILE.role}
                </p>
              </div>
              <div>
                <p className="editorial-ui text-sm text-[var(--color-ink)]">
                  {PROFILE.location}
                </p>
                <p className="text-sm text-[var(--color-muted)] mt-0.5">
                  S1 Teknik Informatika UNIKOM, 2025
                </p>
              </div>
            </div>
          </div>

          {/* Columns 8-12: Large framed editorial portrait plate */}
          <figure className="lg:col-span-5 m-0">
            <div className="editorial-plate overflow-hidden flex items-end justify-center pt-6 sm:pt-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.heroImage}
                alt=""
                width={864}
                height={1152}
                className="h-[380px] sm:h-[470px] lg:h-[530px] w-auto object-contain object-bottom saturate-[0.94] contrast-[1.03] select-none"
              />
            </div>
            <figcaption className="editorial-ui mt-3 text-sm text-[var(--color-muted)]">
              Siswanto, Validation &amp; Qualification Specialist.
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Inverted Ink Band: Reversed-out Editorial Figures */}
      <div className="bg-[var(--color-ink)] text-[var(--color-paper)]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {KEY_FIGURES.map((item) => (
              <div
                key={item.figure}
                className="py-8 sm:py-10 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                <dt className="editorial-display-inv text-[clamp(2.1rem,3.3vw,3rem)] leading-none whitespace-nowrap">
                  {item.figure}
                </dt>
                <dd className="mt-3 text-[15px] leading-snug text-[var(--color-paper)]/78">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
