"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CaretLeft, CaretRight } from "@phosphor-icons/react";
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  TESTIMONIALS,
  TOOLS,
} from "@/data/portfolio";
import type { TimelineItem } from "@/types/portfolio";
import { PORTFOLIO_EASE } from "@/lib/motion";
import {
  AnimateCard,
  AnimateInUp,
  SectionSubtitle,
} from "@/components/ui/MotionPrimitives";

function TimelineBlock({
  title,
  items,
}: {
  title: string;
  items: TimelineItem[];
}) {
  return (
    <div className="content__block block-large">
      <div className="section-h3">
        <AnimateInUp>
          <h3 className="h3__title">{title}</h3>
        </AnimateInUp>
      </div>

      <div className="resume-lines">
        {items.map((item) => (
          <AnimateInUp
            key={`${title}-${item.date}-${item.title}`}
            className="pf-row resume-lines__item"
          >
            <div className="pf-col-12 pf-col-md-2">
              <span className="resume-lines__date">{item.date}</span>
            </div>
            <div className="pf-col-12 pf-col-md-5">
              <h5 className="resume-lines__title">{item.title}</h5>
              <p className="resume-lines__source">
                {item.sourcePrefix}{" "}
                <a
                  href={item.sourceHref}
                  className="text-link-bold"
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.sourceName}
                </a>
                {item.sourceSuffix ? ` ${item.sourceSuffix}` : null}
              </p>
            </div>
            <div className="pf-col-12 pf-col-md-5">
              <p className="small resume-lines__descr">{item.description}</p>
            </div>
          </AnimateInUp>
        ))}
      </div>
    </div>
  );
}

function GradientStar() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 256 256"
      aria-hidden="true"
      style={{ display: "block" }}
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
    <section id="resume" className="inner resume">
      {/* Section Title */}
      <div className="content__block block-large">
        <AnimateInUp>
          <SectionSubtitle label="Resume" />
        </AnimateInUp>
        <AnimateInUp delay={0.08}>
          <h2 className="h2__title">Education and practical experience</h2>
        </AnimateInUp>
        <AnimateInUp delay={0.14}>
          <p className="h2__text">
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
      <TimelineBlock title="My education" items={EDUCATION_ITEMS} />

      {/* Experience */}
      <TimelineBlock title="Work experience" items={EXPERIENCE_ITEMS} />

      {/* Tools Header */}
      <div className="content__block">
        <div className="section-h3 section-h3-grid">
          <AnimateInUp>
            <h3 className="h3__title">My favourite tools</h3>
          </AnimateInUp>
        </div>
      </div>

      {/* Tools List */}
      <div className="content__block grid-block block-large">
        <div className="tools-cards">
          {TOOLS.map((tool, idx) => (
            <AnimateCard
              key={tool.name}
              index={idx}
              columns={5}
              y={50}
              className="tools-cards__item grid-item-s"
            >
              <div className="tools-cards__card">
                <img
                  className="tools-cards__icon"
                  src={tool.icon}
                  alt={`${tool.name} Icon`}
                />
                <h6 className="tools-cards__caption">{tool.name}</h6>
              </div>
            </AnimateCard>
          ))}
        </div>
      </div>

      {/* Testimonials Title */}
      <div className="content__block section-title">
        <AnimateInUp>
          <SectionSubtitle label="Testimonials" />
        </AnimateInUp>
        <AnimateInUp delay={0.08}>
          <h2 className="h2__title">Clients say about me</h2>
        </AnimateInUp>
      </div>

      {/* Testimonials Slider */}
      <div className="content__block">
        {/* Shared SVG linear gradient for testimonial rating stars */}
        <svg
          width="0"
          height="0"
          style={{ position: "absolute" }}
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
          className="testimonials-slider"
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
              <div className="testimonials-card">
                <div className="testimonials-card__tauthor">
                  <div className="tauthor__avatar">
                    <img src={current.avatar} alt={current.name} />
                  </div>
                  <div className="tauthor__info">
                    <p className="tauthor__name">{current.name}</p>
                    <p className="tauthor__position">
                      {current.positionPrefix}{" "}
                      <a
                        href={current.companyHref}
                        className="text-link-bold"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {current.company}
                      </a>
                    </p>
                    <div
                      className="tauthor__rating"
                      aria-label={`${current.rating} out of 5 stars`}
                    >
                      {Array.from({ length: current.rating }).map((_, i) => (
                        <GradientStar key={i} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="testimonials-card__descr">
                  <p>{current.quote}</p>
                </div>

                <div className="testimonials-card__btnholder">
                  <a
                    className="btn mobile-vertical btn-line btn-transparent slide-right"
                    href={current.projectHref}
                  >
                    <span className="btn-caption">Project Page</span>
                    <span className="btn-icon-slide">
                      <ArrowRight weight="bold" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="slider-controls">
            <button
              type="button"
              className="btn btn-square btn-square-s btn-outline slide-left"
              onClick={goPrev}
              aria-label="Previous testimonial"
            >
              <span className="btn-icon-slide">
                <CaretLeft weight="bold" aria-hidden="true" />
              </span>
            </button>
            <button
              type="button"
              className="btn btn-square btn-square-s btn-outline slide-right"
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
    </section>
  );
}
