"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  DownloadSimple,
  SquaresFour,
} from "@phosphor-icons/react";
import {
  HEADLINE_CONTAINER_VARIANTS,
  HEADLINE_ITEM_VARIANTS,
} from "@/lib/motion";
import {
  RollContent,
  SectionSubtitle,
} from "@/components/ui/MotionPrimitives";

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
    <section
      id="home"
      className="relative h-auto py-[6rem] md:py-[7.5rem] lg:h-[calc(100vh-2rem)] lg:py-0 2xl:h-[calc(100vh-8rem)]"
    >
      {/* Headline */}
      <motion.div
        id="headline"
        className="3xl:pr-[10rem] 3xl:pl-[5rem] relative flex flex-col items-start px-[1.5rem] md:px-[6rem] lg:absolute lg:bottom-[4rem] lg:left-0 lg:w-full lg:px-[3rem] xl:pr-[6rem] xl:pl-[3rem] 2xl:bottom-[2rem] 2xl:pr-[8rem] 2xl:pl-[5rem]"
        variants={HEADLINE_CONTAINER_VARIANTS}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={HEADLINE_ITEM_VARIANTS}>
          <SectionSubtitle label="Let's meet!" variant="headline" />
        </motion.div>

        <motion.h1
          className="3xl:max-w-[120rem] max-w-full bg-none [-webkit-text-fill-color:initial] lg:max-w-[80rem] xl:max-w-[92rem] 2xl:max-w-[104rem]"
          variants={HEADLINE_ITEM_VARIANTS}
        >
          <span className="3xl:text-[clamp(6.8rem,4.4vw,8.4rem)] block bg-[linear-gradient(15deg,var(--t-accent)_0%,var(--t-secondary)_80%)] bg-clip-text text-[3.8rem] leading-[1.14] font-bold [-webkit-text-fill-color:transparent] md:text-[5.2rem] lg:text-[5.8rem] xl:text-[6.4rem] 2xl:text-[7.2rem]">
            I&apos;m Al Zahra Ramadhani
          </span>
          <span className="3xl:text-[clamp(4.8rem,3.1vw,5.8rem)] mt-[0.8rem] block bg-[linear-gradient(15deg,var(--t-accent)_0%,var(--t-secondary)_80%)] bg-clip-text text-[2.6rem] leading-[1.22] font-bold [-webkit-text-fill-color:transparent] md:text-[3.6rem] lg:text-[4rem] xl:text-[4.4rem] 2xl:mt-[1rem] 2xl:text-[5rem]">
            Junior Software Engineer
          </span>
          <span className="3xl:text-[clamp(4.8rem,3.1vw,5.8rem)] block bg-[linear-gradient(15deg,var(--t-accent)_0%,var(--t-secondary)_80%)] bg-clip-text text-[2.6rem] leading-[1.22] font-bold [-webkit-text-fill-color:transparent] md:text-[3.6rem] lg:text-[4rem] xl:text-[4.4rem] 2xl:text-[5rem]">
            Web and Mobile Developer
          </span>
        </motion.h1>

        <motion.div
          className="3xl:mt-[4.8rem] mt-[4rem] flex w-full flex-col gap-[1rem] sm:w-auto sm:flex-row md:mt-[4.6rem] 2xl:mt-[5.1rem]"
          variants={HEADLINE_ITEM_VARIANTS}
        >
          <a
            className="group rounded-pf-m text-t-opp-bright lg:text-t-bright 3xl:h-[6rem] 3xl:px-[2.4rem] 3xl:text-[2rem] 3xl:leading-[6rem] before:rounded-pf-m before:ease-portfolio lg:before:border-stroke-controls lg:before:bg-base fine-hover:xl:hover:before:scale-[1.03] relative flex h-[5rem] w-full cursor-pointer items-center justify-center border-0 bg-transparent px-[2rem] font-sans text-[1.6rem] leading-[5rem] font-bold no-underline outline-none select-none before:absolute before:inset-0 before:block before:bg-[linear-gradient(135deg,var(--accent)_0%,var(--secondary)_100%)] before:transition-transform before:duration-300 before:will-change-transform before:content-[''] sm:inline-flex sm:w-auto lg:before:border lg:before:bg-none"
            href="#portfolio"
            onClick={handleScrollToPortfolio}
          >
            <RollContent>
              <span>My Works</span>
              <SquaresFour
                weight="bold"
                className="3xl:h-[2.2rem] 3xl:w-[2.2rem] h-[1.8rem] w-[1.8rem] shrink-0"
                aria-hidden="true"
              />
            </RollContent>
          </a>
          <a
            className="group rounded-pf-m text-t-bright lg:[&_.roll-inner]:text-t-disabled lg:[&_.roll-inner--clone]:text-t-bright 3xl:h-[6rem] 3xl:px-[2.4rem] 3xl:text-[2rem] 3xl:leading-[6rem] before:rounded-pf-m before:border-stroke-controls before:ease-portfolio fine-hover:xl:hover:before:scale-[1.03] relative flex h-[5rem] w-full cursor-pointer items-center justify-center border-0 bg-transparent px-[2rem] font-sans text-[1.6rem] leading-[5rem] font-bold no-underline outline-none select-none before:absolute before:inset-0 before:block before:border before:bg-transparent before:transition-transform before:duration-300 before:will-change-transform before:content-[''] sm:inline-flex sm:w-auto lg:before:border-0"
            href="#0"
          >
            <RollContent>
              <span>Download CV</span>
              <DownloadSimple
                weight="bold"
                className="3xl:h-[2.2rem] 3xl:w-[2.2rem] h-[1.8rem] w-[1.8rem] shrink-0"
                aria-hidden="true"
              />
            </RollContent>
          </a>
        </motion.div>
      </motion.div>

      {/* Rotating Scroll Button */}
      <div
        className="3xl:right-[10rem] relative mt-[5rem] h-auto w-full px-[1.5rem] md:mt-[6rem] md:px-[6rem] lg:absolute lg:right-[3rem] lg:bottom-[4rem] lg:mt-0 lg:w-auto lg:p-0 xl:right-[6rem] 2xl:right-[8rem] 2xl:bottom-[2rem]"
        ref={rotateRef}
      >
        <a
          href="#portfolio"
          className="slide-down text-t-bright 3xl:h-[14rem] 3xl:w-[14rem] relative inline-flex h-[12rem] w-[12rem] items-center justify-center"
          onClick={handleScrollToPortfolio}
          aria-label="Scroll to portfolio"
        >
          <motion.div
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={{ rotate }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 120 120"
              className="3xl:h-[14rem] 3xl:w-[14rem] block h-[12rem] w-[12rem]"
            >
              <defs>
                <path
                  id="scrollTextPath"
                  d="M110,59.5c0,27.6-22.4,50-50,50s-50-22.4-50-50s22.4-50,50-50S110,31.9,110,59.5z"
                />
              </defs>
              <g>
                <use href="#scrollTextPath" fill="none" />
                <text className="fill-t-bright ease-portfolio font-sans text-[12px] font-bold tracking-[0.5px] uppercase transition-all duration-300">
                  <textPath href="#scrollTextPath">
                    Scroll for More * Scroll for More *{" "}
                  </textPath>
                </text>
              </g>
            </svg>
          </motion.div>
          <span className="btn-icon-slide">
            <ArrowDown
              weight="bold"
              className="3xl:h-[2.6rem] 3xl:w-[2.6rem] h-[2.2rem] w-[2.2rem]"
              aria-hidden="true"
            />
          </span>
        </a>
      </div>
    </section>
  );
}
