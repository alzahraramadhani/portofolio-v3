"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowsIn,
  ArrowsOut,
  ArrowUpRight,
  CaretLeft,
  CaretRight,
  GithubLogo,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  X,
} from "@phosphor-icons/react";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { PORTFOLIO_EASE } from "@/lib/motion";
import {
  AnimateCard,
  AnimateInUp,
  SectionSubtitle,
} from "@/components/ui/MotionPrimitives";

export function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? PORTFOLIO_ITEMS[activeIndex] : null;

  const closeModal = useCallback(() => {
    setActiveIndex(null);
    setIsZoomed(false);
    if (typeof document !== "undefined" && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const showPrev = useCallback(() => {
    setIsZoomed(false);
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setIsZoomed(false);
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % PORTFOLIO_ITEMS.length
    );
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("fullscreenchange", handleFsChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("fullscreenchange", handleFsChange);
    };
  }, [isOpen, closeModal, showPrev, showNext]);

  return (
    <section
      id="portfolio"
      className="3xl:pt-[16rem] 3xl:pb-[2rem] py-[6rem] md:py-[7.5rem] lg:pt-[11rem] lg:pb-[4rem] 2xl:pt-[15rem] 2xl:pb-[2rem]"
    >
      {/* Section Title */}
      <div className="3xl:pr-[10rem] 3xl:pl-[5rem] relative mb-[1.4rem] px-[1.5rem] md:mb-[1.9rem] md:px-[6rem] lg:px-[3rem] xl:mb-[1.6rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:mb-[0.4rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <AnimateInUp>
          <SectionSubtitle label="Portfolio" />
        </AnimateInUp>
        <AnimateInUp delay={0.08}>
          <h2>Check out my featured projects</h2>
        </AnimateInUp>
      </div>

      {/* Featured Projects Grid */}
      <div className="3xl:pr-[7.5rem] 3xl:pl-[2.5rem] relative px-0 md:px-[4.5rem] lg:px-[1.5rem] xl:pr-[4.5rem] xl:pl-[1.5rem] 2xl:pr-[5.5rem] 2xl:pl-[2.5rem]">
        <div className="flex w-full flex-wrap items-stretch">
          {PORTFOLIO_ITEMS.map((item, idx) => {
            const titleLines = item.titleLines ?? [item.title];
            return (
              <AnimateCard
                key={item.id}
                index={idx}
                columns={2}
                y={100}
                className="relative mt-[3rem] h-[52rem] w-full flex-none overflow-hidden px-[1.5rem] md:w-1/2 2xl:mt-[5rem] 2xl:h-[62rem] 2xl:px-[2.5rem]"
              >
                <button
                  type="button"
                  className="group rounded-pf-xl border-stroke-elements bg-base-tint ease-portfolio fine-hover:xl:hover:border-stroke-controls flex h-full w-full cursor-pointer flex-col overflow-hidden border p-0 text-left transition-[border-color,transform] duration-300"
                  onClick={() => {
                    setIsZoomed(false);
                    setActiveIndex(idx);
                  }}
                  aria-label={`Open ${item.title} preview`}
                >
                  <div className="w-full p-[3rem] 2xl:p-[5rem]">
                    <h4>
                      {titleLines.map((line, i) => (
                        <span key={line}>
                          {line}
                          {i < titleLines.length - 1 && <br />}
                        </span>
                      ))}
                    </h4>
                    <div className="3xl:mt-[0.9rem] mt-[0.7rem] flex flex-wrap 2xl:mt-[0.8rem]">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-pf-s border-stroke-elements text-t-medium my-[0.5rem] mr-[1rem] inline-flex h-[3.4rem] items-center border bg-transparent px-[1.4rem] font-sans text-[1.5rem] leading-none font-normal [font-variant-numeric:lining-nums]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="small mt-[2.3rem]">{item.description}</p>
                  </div>
                  <div className="relative flex min-h-0 w-full flex-1 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="ease-portfolio fine-hover:xl:group-hover:scale-[1.03] h-full w-full object-cover transition-transform duration-300"
                    />
                  </div>
                </button>
              </AnimateCard>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isOpen && activeItem && activeIndex !== null && (
          <motion.div
            className="bg-per-base-tint fixed inset-0 z-[9998] flex flex-col items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            {/* Top Bar */}
            <div className="absolute top-0 right-0 left-0 z-10 flex h-[7.4rem] items-center justify-between p-[1.5rem]">
              <div className="text-t-per-bright-light h-[4.4rem] rounded-[2rem] bg-black/40 px-[1.4rem] font-sans text-[1.8rem] leading-[4.4rem] font-normal [font-variant-numeric:lining-nums]">
                {activeIndex + 1} / {PORTFOLIO_ITEMS.length}
              </div>

              <div className="flex items-center gap-[1rem]">
                <button
                  type="button"
                  className="border-per-stroke-controls text-t-per-bright-light inline-flex h-[4.4rem] w-[4.4rem] cursor-pointer items-center justify-center rounded-[2rem] border bg-black/40 transition-[scale,transform,opacity] duration-200 ease-in-out hover:scale-[1.06]"
                  onClick={toggleFullscreen}
                  aria-label="Toggle fullscreen"
                  title="Toggle fullscreen"
                >
                  {isFullscreen ? (
                    <ArrowsIn className="h-[2rem] w-[2rem]" weight="bold" />
                  ) : (
                    <ArrowsOut className="h-[2rem] w-[2rem]" weight="bold" />
                  )}
                </button>
                <button
                  type="button"
                  className="border-per-stroke-controls text-t-per-bright-light inline-flex h-[4.4rem] w-[4.4rem] cursor-pointer items-center justify-center rounded-[2rem] border bg-black/40 transition-[scale,transform,opacity] duration-200 ease-in-out hover:scale-[1.06]"
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                  title="Zoom in/out"
                >
                  {isZoomed ? (
                    <MagnifyingGlassMinus className="h-[2rem] w-[2rem]" weight="bold" />
                  ) : (
                    <MagnifyingGlassPlus className="h-[2rem] w-[2rem]" weight="bold" />
                  )}
                </button>
                <button
                  type="button"
                  className="bg-accent text-t-per-bright-dark inline-flex h-[4.4rem] w-[4.4rem] cursor-pointer items-center justify-center rounded-[2rem] border-0 transition-[scale,transform,opacity] duration-200 ease-in-out hover:scale-[1.06]"
                  onClick={closeModal}
                  aria-label="Close preview"
                  title="Close (Esc)"
                >
                  <X className="h-[2rem] w-[2rem]" weight="bold" />
                </button>
              </div>
            </div>

            {/* Arrows */}
            <button
              type="button"
              className="bg-accent text-t-per-bright-dark absolute top-1/2 left-[1.5rem] z-10 inline-flex h-[4.4rem] w-[4.4rem] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2rem] border-0 transition-transform duration-200 ease-in-out hover:scale-[1.08]"
              onClick={showPrev}
              aria-label="Previous project"
            >
              <CaretLeft className="h-[2rem] w-[2rem]" weight="bold" />
            </button>
            <button
              type="button"
              className="bg-accent text-t-per-bright-dark absolute top-1/2 right-[1.5rem] z-10 inline-flex h-[4.4rem] w-[4.4rem] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2rem] border-0 transition-transform duration-200 ease-in-out hover:scale-[1.08]"
              onClick={showNext}
              aria-label="Next project"
            >
              <CaretRight className="h-[2rem] w-[2rem]" weight="bold" />
            </button>

            {/* Stage */}
            <div
              className="relative flex h-full w-full items-center justify-center overflow-hidden px-[1.5rem] pt-[8rem] pb-[18rem] md:px-[7rem] md:pt-[8.5rem] md:pb-[14rem]"
              onClick={(e) => {
                if (e.target === e.currentTarget) closeModal();
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  className={`flex max-h-full max-w-full items-center justify-center ${
                    isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                  }`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, ease: PORTFOLIO_EASE }}
                  onClick={() => setIsZoomed((z) => !z)}
                >
                  <img
                    src={activeItem.fullImage ?? activeItem.image}
                    alt={activeItem.title}
                    className={`ease-portfolio h-auto max-h-[calc(100vh-23rem)] w-auto max-w-[min(82vw,820px)] rounded-[1.6rem] object-contain transition-transform duration-[350ms] ${
                      isZoomed ? "scale-[1.45]" : ""
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Caption */}
            <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 flex justify-center p-[1.5rem]">
              <div className="rounded-pf-xl pointer-events-auto w-full bg-black/55 px-[3rem] py-[2.4rem] backdrop-blur-[8px] xl:max-w-[60rem]">
                <h5 className="text-t-per-bright-light mb-[1rem] font-sans text-[2.4rem] leading-[1.2] font-bold">
                  {activeItem.title}
                </h5>
                <div className="flex flex-wrap">
                  {activeItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-pf-s border-per-stroke-controls text-t-per-bright-light my-[0.5rem] mr-[1rem] inline-flex h-[3.4rem] items-center border bg-transparent px-[1.4rem] font-sans text-[1.5rem] leading-none font-normal [font-variant-numeric:lining-nums]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-t-per-medium-light 3xl:text-[2rem] mt-[0.8rem] font-sans text-[1.8rem] leading-[1.4] font-normal">
                  {activeItem.description}
                </p>
                {(activeItem.liveUrl || activeItem.repoUrl) && (
                  <div className="mt-[1.6rem] flex flex-wrap gap-[1rem]">
                    {activeItem.liveUrl && (
                      <a
                        href={activeItem.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-pf-s bg-accent text-t-per-bright-dark inline-flex h-[3.8rem] items-center gap-[0.6rem] px-[1.6rem] font-sans text-[1.5rem] font-bold transition-transform duration-200 hover:scale-[1.03]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-[1.6rem] w-[1.6rem]" weight="bold" aria-hidden="true" />
                      </a>
                    )}
                    {activeItem.repoUrl && (
                      <a
                        href={activeItem.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-pf-s border-per-stroke-controls text-t-per-bright-light inline-flex h-[3.8rem] items-center gap-[0.6rem] border bg-transparent px-[1.6rem] font-sans text-[1.5rem] font-bold transition-transform duration-200 hover:scale-[1.03]"
                      >
                        <GithubLogo className="h-[1.6rem] w-[1.6rem]" weight="bold" aria-hidden="true" />
                        <span>GitHub Repo</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
