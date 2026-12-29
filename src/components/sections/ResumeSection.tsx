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
    <div className="3xl:mb-[15.6rem] 3xl:pr-[10rem] 3xl:pl-[5rem] relative mb-[11rem] px-[1.5rem] md:mb-[13rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:mb-[14.6rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
      <div className="3xl:mb-[3.7rem] mb-[4.1rem] 2xl:mb-[3.9rem]">
        <AnimateInUp>
          <h3>{title}</h3>
        </AnimateInUp>
      </div>

      <div>
        {items.map((item) => (
          <AnimateInUp
            key={`${title}-${item.date}-${item.title}`}
            className="border-stroke-elements 3xl:pb-[4rem] flex w-full flex-wrap border-b pt-[4.8rem] pb-[4.3rem] first-of-type:border-t md:pt-[4.4rem] md:pb-[4.3rem]"
          >
            <div className="w-full flex-none md:w-1/6">
              <span className="text-t-medium mb-[1.8rem] block font-sans text-[1.5rem] leading-none font-normal [font-variant-numeric:lining-nums] md:mt-[0.4rem] md:mb-0">
                {item.date}
              </span>
            </div>
            <div className="w-full flex-none md:w-5/12">
              <h5 className="pr-[3rem] 2xl:pr-[5rem]">{item.title}</h5>
              <p className="text-t-medium mt-[0.3rem] pr-[3rem] font-sans text-[1.5rem] leading-[1.4] font-normal 2xl:pr-[5rem]">
                {item.sourcePrefix}{" "}
                <a
                  href={item.sourceHref}
                  className="text-link-bold text-t-bright font-bold"
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.sourceName}
                </a>
                {item.sourceSuffix ? ` ${item.sourceSuffix}` : null}
              </p>
            </div>
            <div className="w-full flex-none md:w-5/12">
              <p className="small text-t-medium mt-[2rem] md:mt-0">
                {item.description}
              </p>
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
      <TimelineBlock title="My education" items={EDUCATION_ITEMS} />

      {/* Experience */}
      <TimelineBlock title="Work experience" items={EXPERIENCE_ITEMS} />

      {/* Tools Header */}
      <div className="3xl:pr-[10rem] 3xl:pl-[5rem] relative px-[1.5rem] md:px-[6rem] lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:pr-[8rem] 2xl:pl-[5rem]">
        <div className="3xl:mb-[1.8rem] mb-[2.1rem] 2xl:mb-[2rem]">
          <AnimateInUp>
            <h3>My favourite tools</h3>
          </AnimateInUp>
        </div>
      </div>

      {/* Tools List */}
      <div className="3xl:mb-[15.6rem] 3xl:pr-[7.5rem] 3xl:pl-[2.5rem] relative mb-[11rem] px-0 md:mb-[13rem] md:px-[4.5rem] lg:px-[1.5rem] xl:pr-[4.5rem] xl:pl-[1.5rem] 2xl:mb-[14.6rem] 2xl:pr-[5.5rem] 2xl:pl-[2.5rem]">
        <div className="flex flex-wrap justify-start px-[0.5rem] 2xl:px-[1.5rem]">
          {TOOLS.map((tool, idx) => (
            <AnimateCard
              key={tool.name}
              index={idx}
              columns={5}
              y={50}
              className="mt-[2rem] flex w-1/2 px-[1rem] md:w-1/3 xl:w-1/5"
            >
              <div className="rounded-pf-xl border-stroke-elements bg-base relative w-full border p-[3rem] text-center">
                <img
                  className="3xl:h-[7rem] mx-auto h-[6rem] w-auto md:h-[9rem] xl:h-[6rem]"
                  src={tool.icon}
                  alt={`${tool.name} Icon`}
                />
                <h6 className="mt-[1.5rem] leading-none">{tool.name}</h6>
              </div>
            </AnimateCard>
          ))}
        </div>
      </div>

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
    </section>
  );
}
