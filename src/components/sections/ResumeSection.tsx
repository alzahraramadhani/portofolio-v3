"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CaretLeft,
  CaretRight,
  Database,
  MagnifyingGlassPlus,
  Monitor,
  Wrench,
  X,
} from "@phosphor-icons/react";
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  TESTIMONIALS,
  TOOL_CATEGORIES,
} from "@/data/portfolio";
import type {
  TimelineImage,
  TimelineItem,
  ToolCategoryId,
} from "@/types/portfolio";
import { PORTFOLIO_EASE } from "@/lib/motion";
import {
  AnimateCard,
  AnimateInUp,
  SectionSubtitle,
} from "@/components/ui/MotionPrimitives";
import { GithubActivity } from "./GithubActivity";

interface TimelineLightboxState {
  images: TimelineImage[];
  index: number;
  title: string;
}

function TimelineBlock({
  title,
  items,
  onOpenImage,
}: {
  title: string;
  items: TimelineItem[];
  onOpenImage?: (images: TimelineImage[], index: number, title: string) => void;
}) {
  return (
    <div className="3xl:mb-[15.6rem] 3xl:pr-[10rem] 3xl:pl-[5rem] relative mb-[11rem] px-[1.5rem] md:mb-[13rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:mb-[14.6rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
      <div className="3xl:mb-[3.7rem] mb-[4.1rem] 2xl:mb-[3.9rem]">
        <AnimateInUp>
          <h3>{title}</h3>
        </AnimateInUp>
      </div>

      <div className="before:bg-stroke-elements relative pl-[3.6rem] before:absolute before:top-[1.1rem] before:bottom-[1.1rem] before:left-[0.8rem] before:w-[1px] before:content-[''] md:pl-[4.4rem]">
        {items.map((item, idx) => (
          <AnimateInUp
            key={`${title}-${item.date}-${item.title}`}
            className="border-stroke-elements border-b py-[3.6rem] first-of-type:pt-0 last-of-type:border-b-0 last-of-type:pb-0"
          >
            <div className="relative">
              {/* Circular timeline node aligned with the vertical rail */}
              <span
                className={`ring-base absolute top-[0.3rem] -left-[3.6rem] h-[1.6rem] w-[1.6rem] rounded-full ring-[0.4rem] md:-left-[4.4rem] ${
                  idx === 0
                    ? "bg-[linear-gradient(135deg,var(--accent)_0%,var(--secondary)_100%)] shadow-[0_0_16px_2px_var(--secondary-rgba)]"
                    : "bg-t-muted"
                }`}
                aria-hidden="true"
              />

              {/* Date and optional category badge */}
              <div className="flex flex-wrap items-center justify-between gap-[1rem]">
                <span className="text-t-secondary font-sans text-[1.7rem] leading-none font-bold [font-variant-numeric:lining-nums] 2xl:text-[1.8rem]">
                  {item.date}
                </span>
                {item.badge && (
                  <span className="rounded-pf-s border-stroke-elements bg-base-tint text-t-medium inline-flex items-center border px-[1.5rem] py-[0.65rem] font-sans text-[1.4rem] leading-none font-bold 2xl:text-[1.5rem]">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Title and subtitle / organization */}
              <h5 className="3xl:text-[3rem] mt-[1.2rem] text-[2.4rem] md:text-[2.6rem] 2xl:text-[2.8rem]">
                {item.title}
              </h5>
              {item.subtitle ? (
                <p className="text-t-medium mt-[0.6rem] font-sans text-[1.7rem] leading-[1.4] font-normal 2xl:text-[1.9rem]">
                  {item.subtitle}
                </p>
              ) : item.sourceName ? (
                <p className="text-t-medium mt-[0.6rem] font-sans text-[1.7rem] leading-[1.4] font-normal 2xl:text-[1.9rem]">
                  {item.sourcePrefix ? `${item.sourcePrefix} ` : null}
                  {item.sourceHref ? (
                    <a
                      href={item.sourceHref}
                      className="text-link-bold text-t-bright font-bold"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {item.sourceName}
                    </a>
                  ) : (
                    <span className="text-t-bright font-bold">
                      {item.sourceName}
                    </span>
                  )}
                  {item.sourceSuffix ? ` ${item.sourceSuffix}` : null}
                </p>
              ) : null}

              {/* Description */}
              {item.description && (
                <p className="text-t-medium 3xl:text-[2.2rem] mt-[1.6rem] max-w-[78rem] text-[1.9rem] leading-[1.45] 2xl:text-[2.1rem]">
                  {item.description}
                </p>
              )}

              {/* Optional skill tags */}
              {item.tags && item.tags.length > 0 && (
                <div className="mt-[1.8rem] flex flex-wrap gap-[0.8rem]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-pf-s border-stroke-elements text-t-medium inline-flex h-[3.6rem] items-center border bg-transparent px-[1.5rem] font-sans text-[1.5rem] leading-none font-normal [font-variant-numeric:lining-nums] 2xl:text-[1.6rem]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Optional documentation / certificate thumbnails */}
              {item.images && item.images.length > 0 && (() => {
                const allImages = item.images;
                const visibleImages = allImages.slice(0, 3);
                const extraCount = allImages.length - visibleImages.length;

                return (
                  <div className="mt-[2rem] grid max-w-[78rem] grid-cols-2 gap-[1.4rem] sm:grid-cols-3">
                    {visibleImages.map((img, imgIdx) => {
                      const isOverflowTile = imgIdx === 2 && extraCount > 0;
                      const isContain = img.fit === "contain";
                      return (
                        <button
                          key={`${item.title}-${img.src}-${imgIdx}`}
                          type="button"
                          onClick={() =>
                            onOpenImage?.(allImages, imgIdx, item.title)
                          }
                          className="group rounded-pf-m border-stroke-elements bg-base-tint fine-hover:xl:hover:border-stroke-controls relative aspect-[4/3] w-full cursor-pointer overflow-hidden border p-0 transition-colors duration-300"
                          aria-label={
                            isOverflowTile
                              ? `View ${extraCount} more photos from ${item.title}`
                              : `Preview ${img.alt}`
                          }
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            className={`ease-portfolio fine-hover:xl:group-hover:scale-[1.04] h-full w-full transition-transform duration-300 ${
                              isContain
                                ? "object-contain p-[0.6rem]"
                                : "object-cover"
                            }`}
                          />

                          {isOverflowTile ? (
                            <div className="text-t-per-bright-light absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-[2px] transition-colors duration-300 group-hover:bg-black/50">
                              <span className="font-sans text-[2.6rem] leading-none font-bold [font-variant-numeric:lining-nums]">
                                +{extraCount}
                              </span>
                              <span className="mt-[0.4rem] font-sans text-[1.3rem] leading-none font-bold tracking-[0.04rem] uppercase opacity-90">
                                More Photos
                              </span>
                            </div>
                          ) : (
                            <div className="text-t-per-bright-light fine-hover:xl:group-hover:opacity-100 pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-[0.6rem] bg-black/45 px-[1.2rem] text-center opacity-0 backdrop-blur-[2px] transition-opacity duration-300">
                              <MagnifyingGlassPlus
                                className="h-[2.4rem] w-[2.4rem]"
                                weight="bold"
                                aria-hidden="true"
                              />
                              <span className="line-clamp-1 font-sans text-[1.4rem] leading-none font-bold">
                                {img.caption ?? "View"}
                              </span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          </AnimateInUp>
        ))}
      </div>
    </div>
  );
}

function CategoryIcon({ id }: { id: ToolCategoryId }) {
  switch (id) {
    case "frontend":
      return <Monitor weight="bold" aria-hidden="true" />;
    case "backend":
      return <Database weight="bold" aria-hidden="true" />;
    case "mobile-tools":
      return <Wrench weight="bold" aria-hidden="true" />;
  }
}

function GradientStar() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 256 256"
      className="block h-[1.8rem] w-[1.8rem]"
      aria-hidden="true"
    >
      <path
        fill="url(#ratingStarGradient)"
        d="M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z"
      />
    </svg>
  );
}

export function ResumeSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [lightbox, setLightbox] = useState<TimelineLightboxState | null>(null);

  const openTimelineLightbox = useCallback(
    (images: TimelineImage[], index: number, title: string) => {
      setLightbox({ images, index, title });
    },
    []
  );

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const showPrevImage = useCallback(() => {
    setLightbox((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index - 1 + prev.images.length) % prev.images.length,
          }
        : null
    );
  }, []);

  const showNextImage = useCallback(() => {
    setLightbox((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index + 1) % prev.images.length,
          }
        : null
    );
  }, []);

  useEffect(() => {
    if (!lightbox) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft" && lightbox.images.length > 1) {
        showPrevImage();
      }
      if (event.key === "ArrowRight" && lightbox.images.length > 1) {
        showNextImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox, closeLightbox, showPrevImage, showNextImage]);

  const goPrev = () => {
    setDirection(-1);
    setSlideIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const goNext = () => {
    setDirection(1);
    setSlideIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setSlideIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = TESTIMONIALS[slideIndex];

  return (
    <section
      id="resume"
      className="3xl:pt-[16rem] 3xl:pb-[2rem] py-[6rem] md:py-[7.5rem] lg:pt-[11rem] lg:pb-[4rem] 2xl:pt-[15rem] 2xl:pb-[2rem]"
    >
      {/* Section Title */}
      <div className="3xl:mb-[15.6rem] 3xl:pr-[10rem] 3xl:pl-[5rem] relative mb-[11rem] px-[1.5rem] md:mb-[13rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:mb-[14.6rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <AnimateInUp>
          <SectionSubtitle label="Resume" />
        </AnimateInUp>
        <AnimateInUp delay={0.08}>
          <h2>Education and practical experience</h2>
        </AnimateInUp>
        <AnimateInUp delay={0.14}>
          <p className="3xl:mt-[4.1rem] mt-[3rem] md:mt-[4rem] xl:mt-[3.6rem] 2xl:mt-[4.2rem]">
            Be what you would seem to be - or, if you&apos;d like it put more
            simply - never imagine yourself not to be otherwise than what it
            might appear to others that what you were or{" "}
            <a href="#0" className="text-link">
              might have been
            </a>{" "}
            was not otherwise than what you had been would have appeared to them
            to be otherwise.
          </p>
        </AnimateInUp>
      </div>

      {/* Education */}
      <TimelineBlock
        title="My Education"
        items={EDUCATION_ITEMS}
        onOpenImage={openTimelineLightbox}
      />

      {/* Experience */}
      <TimelineBlock
        title="Experience & Milestone"
        items={EXPERIENCE_ITEMS}
        onOpenImage={openTimelineLightbox}
      />

      {/* Tech Stack & Tools Header */}
      <div className="3xl:pr-[10rem] 3xl:pl-[5rem] relative px-[1.5rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <AnimateInUp>
          <h3>Tech Stack &amp; Tools</h3>
        </AnimateInUp>
        <AnimateInUp delay={0.06}>
          <p className="small text-t-medium mt-[1rem]">
            Technologies, frameworks, and tools I use to build web and mobile
            applications.
          </p>
        </AnimateInUp>
      </div>

      {/* Tech Stack & Tools Categories */}
      <div className="3xl:mb-[15.6rem] 3xl:pr-[10rem] 3xl:pl-[5rem] relative mt-[3rem] mb-[11rem] px-[1.5rem] md:mb-[13rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:mt-[3.6rem] 2xl:mb-[14.6rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <div className="3xl:grid-cols-3 grid grid-cols-1 gap-[2rem] md:grid-cols-2">
          {TOOL_CATEGORIES.map((category, catIdx) => (
            <AnimateCard
              key={category.id}
              index={catIdx}
              columns={3}
              y={50}
              className="flex"
            >
              <div className="rounded-pf-xl border-stroke-elements bg-base-tint 3xl:p-[1.8rem] flex h-full w-full flex-col border p-[1.6rem]">
                {/* Category Header */}
                <div className="mb-[2rem] flex items-center gap-[1.2rem]">
                  <span className="rounded-pf-s border-stroke-elements bg-base text-t-secondary inline-flex h-[4.4rem] w-[4.4rem] shrink-0 items-center justify-center border [&_svg]:h-[2.2rem] [&_svg]:w-[2.2rem]">
                    <CategoryIcon id={category.id} />
                  </span>
                  <h5 className="3xl:text-[2.4rem] text-[2.2rem] leading-none">
                    {category.title}
                  </h5>
                </div>

                {/* Inner 3-column grid of square brand logo tiles */}
                <div className="grid grid-cols-3 gap-[1rem]">
                  {category.items.map((tool) => (
                    <div
                      key={tool.name}
                      className="rounded-pf-m border-stroke-elements bg-base fine-hover:xl:hover:border-stroke-controls flex aspect-square flex-col items-center justify-center border px-[0.5rem] py-[0.8rem] text-center transition-colors duration-300"
                    >
                      <img
                        className={`3xl:h-[5.2rem] mx-auto h-[4.4rem] w-auto object-contain ${
                          tool.invertOnDark ? "dark:invert" : ""
                        }`}
                        src={tool.icon}
                        alt={`${tool.name} Icon`}
                      />
                      <h6 className="3xl:text-[1.5rem] mt-[1rem] text-[1.35rem] leading-none">
                        {tool.name}
                      </h6>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateCard>
          ))}
        </div>
      </div>

      {/* GitHub Contribution Activity */}
      <GithubActivity />

      {/* Testimonials Title */}
      <div className="3xl:mb-[5.3rem] 3xl:pr-[10rem] 3xl:pl-[5rem] relative mb-[4rem] px-[1.5rem] md:mb-[5rem] md:px-[6rem] lg:px-[3rem] xl:mb-[4.7rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <AnimateInUp>
          <SectionSubtitle label="Testimonials" />
        </AnimateInUp>
        <AnimateInUp delay={0.08}>
          <h2>Clients say about me</h2>
        </AnimateInUp>
      </div>

      {/* Testimonials Slider */}
      <div className="3xl:pr-[10rem] 3xl:pl-[5rem] relative px-[1.5rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        {/* Shared SVG linear gradient for testimonial rating stars */}
        <svg
          width="0"
          height="0"
          className="absolute h-0 w-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="ratingStarGradient"
              x1="0%"
              y1="100%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="var(--t-accent)" />
              <stop offset="80%" stopColor="var(--t-secondary)" />
            </linearGradient>
          </defs>
        </svg>

        <div
          className="3xl:pb-[8rem] relative overflow-hidden pb-[7rem]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.name}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.45, ease: PORTFOLIO_EASE }}
            >
              <div className="rounded-pf-xl border-stroke-elements bg-base border p-[3rem] 2xl:p-[5rem]">
                <div className="flex">
                  <div className="rounded-pf-m md:rounded-pf-l mr-[2rem] h-[6rem] w-[6rem] min-w-[6rem] overflow-hidden md:h-[10rem] md:w-[10rem] md:min-w-[10rem]">
                    <img src={current.avatar} alt={current.name} />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-t-bright font-sans text-[2.4rem] leading-[1.05] font-bold md:text-[2.6rem] 2xl:text-[3rem]">
                      {current.name}
                    </p>
                    <p className="text-t-medium font-sans text-[1.5rem] leading-[1.4] font-normal md:mt-[0.2rem]">
                      {current.positionPrefix}{" "}
                      <a
                        href={current.companyHref}
                        className="text-link-bold text-t-bright font-bold"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {current.company}
                      </a>
                    </p>
                    <div
                      className="mt-[1rem] mb-[0.6rem] flex gap-[0.8rem]"
                      aria-label={`${current.rating} out of 5 stars`}
                    >
                      {Array.from({ length: current.rating }).map((_, i) => (
                        <GradientStar key={i} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-[2rem] max-w-[105rem] 2xl:mt-[3.9rem]">
                  <p>{current.quote}</p>
                </div>

                <div className="mt-[2rem] 2xl:mt-[3.4rem]">
                  <a
                    className="slide-right text-t-bright 3xl:text-[2rem] 3xl:[&_svg]:h-[2.2rem] 3xl:[&_svg]:w-[2.2rem] relative flex w-full cursor-pointer items-center justify-start gap-[0.6rem] border-0 bg-transparent p-0 font-sans text-[1.6rem] leading-none font-bold no-underline outline-none select-none sm:inline-flex sm:w-auto [&_svg]:h-[1.8rem] [&_svg]:w-[1.8rem]"
                    href={current.projectHref}
                  >
                    <span>Project Page</span>
                    <span className="btn-icon-slide">
                      <ArrowRight weight="bold" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-0 left-0 flex gap-[1rem]">
            <button
              type="button"
              className="slide-left rounded-pf-m border-stroke-controls text-t-bright 3xl:h-[6rem] 3xl:w-[6rem] relative inline-flex h-[5rem] w-[5rem] cursor-pointer items-center justify-center border bg-transparent p-0 no-underline outline-none select-none [&_svg]:h-[1.4rem] [&_svg]:w-[1.4rem]"
              onClick={goPrev}
              aria-label="Previous testimonial"
            >
              <span className="btn-icon-slide">
                <CaretLeft weight="bold" aria-hidden="true" />
              </span>
            </button>
            <button
              type="button"
              className="slide-right rounded-pf-m border-stroke-controls text-t-bright 3xl:h-[6rem] 3xl:w-[6rem] relative inline-flex h-[5rem] w-[5rem] cursor-pointer items-center justify-center border bg-transparent p-0 no-underline outline-none select-none [&_svg]:h-[1.4rem] [&_svg]:w-[1.4rem]"
              onClick={goNext}
              aria-label="Next testimonial"
            >
              <span className="btn-icon-slide">
                <CaretRight weight="bold" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
      {/* Timeline Image Lightbox Modal */}
      <AnimatePresence>
        {lightbox && lightbox.images[lightbox.index] && (
          <motion.div
            className="bg-per-base-tint fixed inset-0 z-[9998] flex flex-col items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.images[lightbox.index].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            {/* Top Bar */}
            <div className="absolute top-0 right-0 left-0 z-10 flex h-[7.4rem] items-center justify-between p-[1.5rem]">
              <div className="text-t-per-bright-light h-[4.4rem] rounded-[2rem] bg-black/40 px-[1.4rem] font-sans text-[1.8rem] leading-[4.4rem] font-normal [font-variant-numeric:lining-nums]">
                {lightbox.index + 1} / {lightbox.images.length}
              </div>
              <button
                type="button"
                className="bg-accent text-t-per-bright-dark inline-flex h-[4.4rem] w-[4.4rem] cursor-pointer items-center justify-center rounded-[2rem] border-0 transition-[transform,opacity] duration-200 ease-in-out hover:scale-[1.06]"
                onClick={closeLightbox}
                aria-label="Close preview"
                title="Close (Esc)"
              >
                <X className="h-[2rem] w-[2rem]" weight="bold" />
              </button>
            </div>

            {/* Arrows (when multiple images) */}
            {lightbox.images.length > 1 && (
              <>
                <button
                  type="button"
                  className="bg-accent text-t-per-bright-dark absolute top-1/2 left-[1.5rem] z-10 inline-flex h-[4.4rem] w-[4.4rem] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2rem] border-0 transition-transform duration-200 ease-in-out hover:scale-[1.08]"
                  onClick={showPrevImage}
                  aria-label="Previous image"
                >
                  <CaretLeft className="h-[2rem] w-[2rem]" weight="bold" />
                </button>
                <button
                  type="button"
                  className="bg-accent text-t-per-bright-dark absolute top-1/2 right-[1.5rem] z-10 inline-flex h-[4.4rem] w-[4.4rem] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2rem] border-0 transition-transform duration-200 ease-in-out hover:scale-[1.08]"
                  onClick={showNextImage}
                  aria-label="Next image"
                >
                  <CaretRight className="h-[2rem] w-[2rem]" weight="bold" />
                </button>
              </>
            )}

            {/* Image Stage */}
            <div
              className="relative flex h-full w-full items-center justify-center overflow-hidden px-[1.5rem] pt-[8rem] pb-[15rem] md:px-[7rem] md:pt-[8.5rem] md:pb-[13rem]"
              onClick={(e) => {
                if (e.target === e.currentTarget) closeLightbox();
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${lightbox.title}-${lightbox.images[lightbox.index].src}`}
                  src={lightbox.images[lightbox.index].src}
                  alt={lightbox.images[lightbox.index].alt}
                  className="h-auto max-h-[calc(100vh-22rem)] w-auto max-w-[min(86vw,900px)] rounded-[1.6rem] object-contain"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, ease: PORTFOLIO_EASE }}
                />
              </AnimatePresence>
            </div>

            {/* Caption */}
            <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 flex justify-center p-[1.5rem]">
              <div className="rounded-pf-xl pointer-events-auto w-full bg-black/55 px-[3rem] py-[2rem] backdrop-blur-[8px] xl:max-w-[60rem]">
                <h5 className="text-t-per-bright-light font-sans text-[2.2rem] leading-[1.2] font-bold">
                  {lightbox.title}
                </h5>
                <p className="text-t-per-medium-light mt-[0.6rem] font-sans text-[1.6rem] leading-[1.4] font-normal">
                  {lightbox.images[lightbox.index].caption ??
                    lightbox.images[lightbox.index].alt}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
