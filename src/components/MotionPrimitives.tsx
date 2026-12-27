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
import type { SocialLink } from "@/data/portfolioData";

export const BRAXTON_EASE = [0.23, 0.65, 0.74, 1.09] as const;

export function SparkleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="currentColor"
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
  className = "h2__subtitle",
}: {
  label: string;
  className?: string;
}) {
  return (
    <p className={className}>
      <SparkleIcon />
      <span>{label}</span>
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
      transition={{ duration: 0.6, delay, ease: BRAXTON_EASE }}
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
      transition={{ duration: 0.6, delay, ease: BRAXTON_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function RollContent({ children }: { children: ReactNode }) {
  return (
    <span className="roll-window">
      <span className="roll-inner">{children}</span>
      <span className="roll-inner--clone" aria-hidden="true">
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
