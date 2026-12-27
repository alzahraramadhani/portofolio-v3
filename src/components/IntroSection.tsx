"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  DownloadSimple,
  SquaresFour,
} from "@phosphor-icons/react";
import {
  BRAXTON_EASE,
  RollContent,
  SectionSubtitle,
} from "./MotionPrimitives";

const headlineContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.45,
    },
  },
};

const headlineItem = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: BRAXTON_EASE },
  },
};

export function IntroSection() {
  const rotateRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: rotateRef,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const handleScrollToPortfolio = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("portfolio");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="main intro">
      {/* Headline */}
      <motion.div
        id="headline"
        className="headline"
        variants={headlineContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={headlineItem}>
          <SectionSubtitle label="Let's meet!" className="headline__subtitle" />
        </motion.div>

        <motion.h1 className="headline__title" variants={headlineItem}>
          I&apos;m Alex Walker
          <br />
          Digital designer and illustrator.
        </motion.h1>

        <motion.div className="headline__btnholder" variants={headlineItem}>
          <a
            className="btn mobile-vertical btn-default btn-hover btn-hover-accent-mobile"
            href="#portfolio"
            onClick={handleScrollToPortfolio}
          >
            <RollContent>
              <span>My Works</span>
              <SquaresFour
                weight="bold"
                className="btn-icon"
                aria-hidden="true"
              />
            </RollContent>
          </a>
          <a
            className="btn mobile-vertical btn-default btn-hover btn-hover-outline-mobile"
            href="#0"
          >
            <RollContent>
              <span>Download CV</span>
              <DownloadSimple
                weight="bold"
                className="btn-icon"
                aria-hidden="true"
              />
            </RollContent>
          </a>
        </motion.div>
      </motion.div>

      {/* Rotating Scroll Button */}
      <div className="rotating-btn" ref={rotateRef}>
        <a
          href="#portfolio"
          className="rotating-btn__link slide-down"
          onClick={handleScrollToPortfolio}
          aria-label="Scroll to portfolio"
        >
          <motion.div className="rotating-btn__svg-wrap" style={{ rotate }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
              <defs>
                <path
                  id="braxtonScrollTextPath"
                  d="M110,59.5c0,27.6-22.4,50-50,50s-50-22.4-50-50s22.4-50,50-50S110,31.9,110,59.5z"
                />
              </defs>
              <g>
                <use href="#braxtonScrollTextPath" fill="none" />
                <text>
                  <textPath href="#braxtonScrollTextPath">
                    Scroll for More * Scroll for More *{" "}
                  </textPath>
                </text>
              </g>
            </svg>
          </motion.div>
          <span className="btn-icon-slide">
            <ArrowDown weight="bold" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
