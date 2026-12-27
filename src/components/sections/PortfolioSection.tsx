"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowsIn,
  ArrowsOut,
  CaretLeft,
  CaretRight,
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
    <section id="portfolio" className="inner inner-first portfolio">
      {/* Section Title */}
      <div className="content__block section-grid-title">
        <AnimateInUp>
          <SectionSubtitle label="Portfolio" />
        </AnimateInUp>
        <AnimateInUp delay={0.08}>
          <h2 className="h2__title">Check out my featured projects</h2>
        </AnimateInUp>
      </div>

      {/* Works Gallery */}
      <div className="content__block grid-block">
        <div className="pf-row">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <AnimateCard
              key={item.id}
              index={idx}
              columns={2}
              y={100}
              className="pf-col-12 pf-col-md-6 gallery__item grid-item"
            >
              <button
                type="button"
                className="gallery__link"
                onClick={() => {
                  setIsZoomed(false);
                  setActiveIndex(idx);
                }}
                aria-label={`Open ${item.title} preview`}
              >
                <div
                  className="picture"
                  style={{ backgroundImage: `url(${item.thumb})` }}
                  aria-hidden="true"
                />
                <img
                  src={item.thumb}
                  className="gallery__image"
                  alt={item.title}
                />
              </button>

              <div className="gallery__descr">
                <h5>{item.title}</h5>
                <div className="card__tags flex flex-wrap">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-tag${item.opposite ? " opposite" : ""}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="small">{item.description}</p>
              </div>
            </AnimateCard>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isOpen && activeItem && activeIndex !== null && (
          <motion.div
            className="lb-overlay"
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
            <div className="lb-topbar">
              <div className="lb-counter">
                {activeIndex + 1} / {PORTFOLIO_ITEMS.length}
              </div>

              <div className="lb-controls">
                <button
                  type="button"
                  className="lb-btn"
                  onClick={toggleFullscreen}
                  aria-label="Toggle fullscreen"
                  title="Toggle fullscreen"
                >
                  {isFullscreen ? (
                    <ArrowsIn size={20} weight="bold" />
                  ) : (
                    <ArrowsOut size={20} weight="bold" />
                  )}
                </button>
                <button
                  type="button"
                  className="lb-btn"
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                  title="Zoom in/out"
                >
                  {isZoomed ? (
                    <MagnifyingGlassMinus size={20} weight="bold" />
                  ) : (
                    <MagnifyingGlassPlus size={20} weight="bold" />
                  )}
                </button>
                <button
                  type="button"
                  className="lb-btn lb-btn--close"
                  onClick={closeModal}
                  aria-label="Close preview"
                  title="Close (Esc)"
                >
                  <X size={20} weight="bold" />
                </button>
              </div>
            </div>

            {/* Arrows */}
            <button
              type="button"
              className="lb-arrow lb-arrow--left"
              onClick={showPrev}
              aria-label="Previous project"
            >
              <CaretLeft size={20} weight="bold" />
            </button>
            <button
              type="button"
              className="lb-arrow lb-arrow--right"
              onClick={showNext}
              aria-label="Next project"
            >
              <CaretRight size={20} weight="bold" />
            </button>

            {/* Stage */}
            <div
              className="lb-stage"
              onClick={(e) => {
                if (e.target === e.currentTarget) closeModal();
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  className={`lb-image-wrap${isZoomed ? " is-zoomed" : ""}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, ease: PORTFOLIO_EASE }}
                  onClick={() => setIsZoomed((z) => !z)}
                >
                  <img
                    src={activeItem.fullImage}
                    alt={activeItem.title}
                    className="lb-image"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Caption */}
            <div className="lb-caption">
              <div className="lb-caption__center">
                <h5>{activeItem.title}</h5>
                <div className="flex flex-wrap">
                  {activeItem.tags.map((tag) => (
                    <span key={tag} className="rounded-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <p>{activeItem.description}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
