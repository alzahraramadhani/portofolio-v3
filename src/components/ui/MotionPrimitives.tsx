"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  BehanceLogo,
  DribbbleLogo,
  InstagramLogo,
  PinterestLogo,
  TwitchLogo,
} from "@phosphor-icons/react";
import { PORTFOLIO_EASE } from "@/lib/motion";
import type { SocialLink } from "@/types/portfolio";

export function SparkleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="currentColor"
      className="3xl:h-[1.3rem] 3xl:w-[1.3rem] block h-[1.1rem] w-[1.1rem] shrink-0"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M5.6,12.6c-0.5-0.8-0.7-2.4-1.7-3.5c-1-1-2.7-1.2-3.5-1.7C-0.1,7-0.1,6,0.4,5.6c0.8-0.5,2.3-0.6,3.5-1.8C5,2.8,5.1,1.2,5.6,0.4C6-0.1,7-0.1,7.4,0.4c0.5,0.8,0.7,2.4,1.8,3.5c1.2,1.2,2.6,1.2,3.5,1.7c0.6,0.4,0.6,1.4,0,1.7C11.8,7.9,10.2,8,9.1,9.1c-1,1-1.2,2.7-1.7,3.5C7,13.1,6,13.1,5.6,12.6z"
      />
    </svg>
  );
}

export function SectionSubtitle({
  label,
  variant,
  className = "",
}: {
  label: string;
  variant?: "section" | "headline";
  className?: string;
}) {
  const isHeadline =
    variant === "headline" || className === "headline__subtitle";
  const extraClass =
    className === "headline__subtitle" || className === "h2__subtitle"
      ? ""
      : className;

  const spacingClass = isHeadline
    ? "leading-[3.3rem] 3xl:leading-[3.8rem] mb-[1rem] md:mb-[1.4rem] xl:mb-[1.7rem] 2xl:mb-[1.9rem] 3xl:mb-[2.2rem]"
    : "leading-none mb-[0.7rem] md:mb-[1.1rem] xl:mb-[1.3rem] 2xl:mb-[1.6rem] 3xl:mb-[1.7rem]";

  return (
    <p
      className={`rounded-pf-s border-stroke-elements bg-base text-t-medium 3xl:h-[3.8rem] 3xl:text-[1.5rem] inline-flex h-[3.4rem] items-center border px-[1.4rem] font-sans text-[1.3rem] font-bold ${spacingClass}${extraClass ? ` ${extraClass}` : ""}`}
    >
      <SparkleIcon />
      <span className="ml-[1rem] block pt-[0.1rem]">{label}</span>
    </p>
  );
}

export function AnimateInUp({
  children,
  className,
  delay = 0,
  y = 50,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: PORTFOLIO_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function AnimateCard({
  children,
  className,
  index,
  columns = 2,
  y = 60,
}: {
  children: ReactNode;
  className?: string;
  index: number;
  columns?: number;
  y?: number;
}) {
  const delay = (index % columns) * 0.12;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay, ease: PORTFOLIO_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function RollContent({
  children,
  fullSize = false,
}: {
  children: ReactNode;
  fullSize?: boolean;
}) {
  return (
    <span
      className={`roll-window relative z-[1] inline-flex h-full items-center justify-center overflow-hidden leading-none${
        fullSize ? " w-full" : ""
      }`}
    >
      <span className="roll-inner ease-portfolio fine-hover:xl:group-hover:-translate-y-[105%] inline-flex items-center justify-center gap-[0.6rem] transition-[transform,color] duration-300 will-change-transform">
        {children}
      </span>
      <span
        className="roll-inner--clone ease-portfolio fine-hover:xl:group-hover:translate-y-0 pointer-events-none absolute inset-0 inline-flex translate-y-[105%] items-center justify-center gap-[0.6rem] transition-[transform,color] duration-300 will-change-transform"
        aria-hidden="true"
      >
        {children}
      </span>
    </span>
  );
}

export function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "dribbble":
      return <DribbbleLogo weight="bold" aria-hidden="true" />;
    case "behance":
      return <BehanceLogo weight="bold" aria-hidden="true" />;
    case "instagram":
      return <InstagramLogo weight="bold" aria-hidden="true" />;
    case "twitch":
      return <TwitchLogo weight="bold" aria-hidden="true" />;
    case "pinterest":
      return <PinterestLogo weight="bold" aria-hidden="true" />;
  }
}
