"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  KeyRound,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  PORTFOLIO_COPY,
  type ProjectCategoryKey,
} from "@/data/translations";
import ProjectVisual from "@/components/ProjectVisual";

export default function SelectedWorks() {
  const { lang } = useLanguage();
  const copy = PORTFOLIO_COPY[lang];
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryKey>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [copiedField, setCopiedField] = useState<"username" | "password" | null>(
    null
  );

  const selectedProject =
    copy.projects.find((project) => project.id === selectedProjectId) ?? null;

  const handleCopy = async (
    value: string,
    field: "username" | "password"
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; ignore silently
    }
  };

  const closeModal = () => {
    setSelectedProjectId(null);
    setCopiedField(null);
  };

  const publishedProjects = copy.projects.filter(
    (project) => project.published !== false
  );

  // Only show category tabs that have at least one published project (and only when > 1 project)
  const availableCategories = copy.works.categories.filter(
    (cat) =>
      cat.key === "all" ||
      publishedProjects.some((project) => project.categoryKey === cat.key)
  );
  const showFilters =
    publishedProjects.length > 1 && availableCategories.length > 2;

  const filteredProjects =
    !showFilters || activeCategory === "all"
      ? publishedProjects
      : publishedProjects.filter(
          (project) => project.categoryKey === activeCategory
        );

  useEffect(() => {
    if (!selectedProjectId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProjectId(null);
        setCopiedField(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProjectId]);

  const isSingleFeatured = filteredProjects.length === 1;

  return (
    <section
      id="proyek"
      className="border-b border-[#181D24]/[0.06] bg-[#F8F7F4] py-20 sm:py-24"
    >
      <div className="editorial-container">
        {/* Section Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow-label">{copy.works.eyebrow}</p>
            <h2 className="font-editorial mt-2.5 text-[1.85rem] leading-[1.12] font-medium tracking-[-0.018em] text-[#181D24] sm:text-[2.45rem]">
              {copy.works.heading}
            </h2>
          </div>

          <a
            href={copy.profile.cvPath}
            download={copy.profile.cvDownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#4F56B8] transition-colors hover:text-[#181D24]"
          >
            <span>{copy.works.downloadFullCv}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
          </a>
        </div>

        {/* Interactive Category Filter Pills (shown when multiple categories exist) */}
        {showFilters && (
          <div
            role="tablist"
            aria-label={copy.works.filterAria}
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {availableCategories.map((category) => {
              const isActive = activeCategory === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.key)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-[#181D24] text-white shadow-xs"
                      : "text-[#4E5563] hover:bg-[#181D24]/[0.06] hover:text-[#181D24]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Featured Single Case Study Card OR Multi-Column Grid */}
        {isSingleFeatured ? (
          <div className="mt-9">
            {filteredProjects.map((project) => {
              const cardContent = (
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#181D24]/[0.06] lg:col-span-6 lg:aspect-auto lg:min-h-[340px] lg:border-r lg:border-b-0">
                    <ProjectVisual type={project.visualType} variant="card" />
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true" className="text-[#747B8A]">
                          ·
                        </span>
                        <span className="text-[#747B8A]">{project.period}</span>
                      </div>

                      <h3 className="font-editorial mt-3 text-[1.6rem] leading-[1.2] font-semibold tracking-[-0.015em] text-[#181D24] transition-colors group-hover:text-[#4F56B8] sm:text-[1.9rem]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs font-medium text-[#747B8A]">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-[14.5px] leading-[1.7] text-[#4E5563]">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.standards.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[#E9ECFA]/80 px-3 py-1 text-[11.5px] font-medium text-[#4F56B8]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[#181D24]/[0.08] pt-5">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#181D24] transition-colors group-hover:text-[#4F56B8]">
                        <span>{copy.works.readCaseStudyCta}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          strokeWidth={1.85}
                        />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#747B8A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4F56B8]"
                        strokeWidth={1.75}
                      />
                    </div>
                  </div>
                </div>
              );

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  {project.caseStudyHref ? (
                    <Link
                      href={project.caseStudyHref}
                      className="group block overflow-hidden rounded-3xl border border-[#181D24]/[0.08] bg-white shadow-[0_6px_24px_-12px_rgba(24,29,36,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#181D24]/[0.16] hover:shadow-[0_18px_40px_-16px_rgba(24,29,36,0.14)]"
                    >
                      {cardContent}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProjectId(project.id);
                        setCopiedField(null);
                      }}
                      className="group block w-full overflow-hidden rounded-3xl border border-[#181D24]/[0.08] bg-white text-left shadow-[0_6px_24px_-12px_rgba(24,29,36,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#181D24]/[0.16] hover:shadow-[0_18px_40px_-16px_rgba(24,29,36,0.14)]"
                    >
                      {cardContent}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div
            className={`mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7 ${
              filteredProjects.length === 3 || filteredProjects.length >= 5
                ? "lg:grid-cols-3"
                : ""
            }`}
          >
            {filteredProjects.map((project, index) => {
              const inner = (
                <>
                  {/* Bespoke 16:10 Visual Preview */}
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#181D24]/[0.06]">
                    <ProjectVisual type={project.visualType} variant="card" />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true" className="text-[#747B8A]">
                          ·
                        </span>
                        <span className="text-[#747B8A]">{project.period}</span>
                      </div>

                      <div className="mt-2.5 flex items-start justify-between gap-3">
                        <h3 className="font-editorial text-[19px] leading-[1.28] font-semibold tracking-[-0.01em] text-[#181D24] transition-colors group-hover:text-[#4F56B8]">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#747B8A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4F56B8]"
                          strokeWidth={1.75}
                        />
                      </div>

                      <p className="mt-1.5 text-[12.5px] font-medium text-[#747B8A]">
                        {project.subtitle}
                      </p>

                      {project.caseStudyHref && (
                        <p className="mt-3 line-clamp-3 text-[13.5px] leading-[1.65] text-[#4E5563]">
                          {project.summary}
                        </p>
                      )}

                      {project.guestAccess && (
                        <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#E9ECFA]/80 px-2.5 py-1 text-[11px] font-semibold text-[#4F56B8]">
                          <KeyRound
                            className="h-3 w-3 shrink-0"
                            strokeWidth={1.9}
                          />
                          <span>{copy.works.liveDemoBadge}</span>
                        </div>
                      )}
                    </div>

                    {project.caseStudyHref && (
                      <div className="mt-5 flex items-center justify-between border-t border-[#181D24]/[0.08] pt-4">
                        <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#181D24] transition-colors group-hover:text-[#4F56B8]">
                          <span>{copy.works.readCaseStudyCta}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            strokeWidth={1.85}
                          />
                        </span>
                      </div>
                    )}

                    {project.cardDisclaimer && (
                      <div className="mt-3.5 rounded-lg border-l-2 border-[#666ED4] bg-[#F5F3EF] px-3 py-2">
                        <p className="text-[11.5px] leading-[1.45] text-[#4E5563]">
                          <span className="font-semibold text-[#181D24]">
                            {copy.works.honestNotePrefix}
                          </span>
                          {project.cardDisclaimer}
                        </p>
                      </div>
                    )}
                  </div>
                </>
              );

              const sharedClass =
                "group flex h-full flex-col overflow-hidden rounded-2xl border border-[#181D24]/[0.07] bg-white text-left shadow-[0_2px_12px_-4px_rgba(24,29,36,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#181D24]/[0.14] hover:shadow-[0_14px_32px_-12px_rgba(24,29,36,0.12)]";

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(index * 0.05, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {project.caseStudyHref ? (
                    <Link href={project.caseStudyHref} className={sharedClass}>
                      {inner}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProjectId(project.id);
                        setCopiedField(null);
                      }}
                      className={`${sharedClass} w-full`}
                    >
                      {inner}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Project Detail Modal (for projects without a dedicated route) */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181D24]/45 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#181D24]/10 bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#181D24]/[0.08] bg-white/95 px-5 py-3.5 backdrop-blur-sm sm:px-6">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F56B8]">
                <span>{selectedProject.categoryLabel}</span>
                <span aria-hidden="true" className="text-[#747B8A]">
                  ·
                </span>
                <span className="text-[#747B8A]">{selectedProject.period}</span>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label={copy.works.closeModalAria}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#181D24]/10 bg-[#F5F3EF] text-[#181D24] transition-colors hover:bg-[#E9ECFA] hover:text-[#4F56B8]"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            <div className="aspect-[16/8] w-full overflow-hidden border-b border-[#181D24]/[0.08]">
              <ProjectVisual type={selectedProject.visualType} variant="modal" />
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-editorial text-2xl leading-tight font-medium text-[#181D24] sm:text-[1.75rem]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-1 text-xs font-medium text-[#747B8A]">
                {selectedProject.organization}
              </p>

              <p className="mt-4 text-[15px] leading-[1.7] text-[#4E5563]">
                {selectedProject.summary}
              </p>

              {selectedProject.guestAccess && (
                <div className="mt-5 rounded-xl border border-[#181D24]/10 bg-[#F8F7F4] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <KeyRound
                        className="h-4 w-4 text-[#4F56B8]"
                        strokeWidth={1.85}
                      />
                      <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#181D24]">
                        {copy.works.guestAccessTitle}
                      </h4>
                    </div>
                    {selectedProject.externalUrl && (
                      <a
                        href={selectedProject.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F56B8] transition-colors hover:text-[#181D24]"
                      >
                        <span className="font-mono">
                          {selectedProject.externalUrl.replace(/^https?:\/\//, "")}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </a>
                    )}
                  </div>

                  {selectedProject.guestAccess.note && (
                    <p className="mt-2 text-[13px] leading-[1.55] text-[#4E5563]">
                      {selectedProject.guestAccess.note}
                    </p>
                  )}

                  <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="flex items-center justify-between rounded-lg border border-[#181D24]/[0.08] bg-white px-3.5 py-2.5">
                      <div className="min-w-0">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#747B8A]">
                          {copy.works.usernameLabel}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[13.5px] font-medium text-[#181D24]">
                          {selectedProject.guestAccess.username}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            selectedProject.guestAccess!.username,
                            "username"
                          )
                        }
                        aria-label={copy.works.copyUsernameAria}
                        className="ml-3 inline-flex items-center gap-1 rounded-md border border-[#181D24]/10 bg-[#F5F3EF] px-2.5 py-1.5 text-[11px] font-medium text-[#181D24] transition-colors hover:bg-[#E9ECFA] hover:text-[#4F56B8]"
                      >
                        {copiedField === "username" ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#22A06B]" />
                            <span>{copy.works.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{copy.works.copy}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-[#181D24]/[0.08] bg-white px-3.5 py-2.5">
                      <div className="min-w-0">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#747B8A]">
                          {copy.works.passwordLabel}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[13.5px] font-medium text-[#181D24]">
                          {selectedProject.guestAccess.password}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            selectedProject.guestAccess!.password,
                            "password"
                          )
                        }
                        aria-label={copy.works.copyPasswordAria}
                        className="ml-3 inline-flex items-center gap-1 rounded-md border border-[#181D24]/10 bg-[#F5F3EF] px-2.5 py-1.5 text-[11px] font-medium text-[#181D24] transition-colors hover:bg-[#E9ECFA] hover:text-[#4F56B8]"
                      >
                        {copiedField === "password" ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#22A06B]" />
                            <span>{copy.works.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{copy.works.copy}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {selectedProject.fullDisclaimer && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border-l-[3px] border-[#666ED4] bg-[#F5F3EF] p-4">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4F56B8]"
                    strokeWidth={1.85}
                  />
                  <p className="text-[13px] leading-[1.6] text-[#181D24]">
                    {selectedProject.fullDisclaimer}
                  </p>
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#181D24]">
                  {copy.works.scopeHeading}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#4E5563]"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#4F56B8]"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#181D24]">
                  {copy.works.standardsHeading}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.standards.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#E9ECFA]/80 px-3 py-1 text-xs font-medium text-[#4F56B8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#181D24]/[0.08] pt-5">
                {selectedProject.externalUrl ? (
                  <a
                    href={selectedProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#181D24] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#2A313C]"
                  >
                    <span>
                      {selectedProject.externalLabel ??
                        copy.works.defaultExternalLabel}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                ) : (
                  <span className="text-xs text-[#747B8A]">
                    {copy.works.discussionNote}
                  </span>
                )}

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-[#181D24]/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#181D24] transition-colors hover:bg-[#F5F3EF]"
                >
                  {copy.works.closeButton}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
