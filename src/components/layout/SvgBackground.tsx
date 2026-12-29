"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { PORTFOLIO_EASE } from "@/lib/motion";

export function SvgBackground() {
  const { scrollYProgress } = useScroll();
  const topY = useTransform(scrollYProgress, [0, 1], [0, 420]);
  const bottomY = useTransform(scrollYProgress, [0, 1], [0, 1200]);

  return (
    <div
      id="svgBackground"
      className="pointer-events-none absolute top-0 left-0 z-0 h-full w-full overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        className="3xl:-top-[45vh] 3xl:-right-[5vw] 3xl:h-[88rem] 3xl:w-[88rem] absolute -top-[15vh] -right-[30vw] h-[32rem] w-[32rem] md:-top-[15vh] md:-right-[10vw] md:h-[46.5rem] md:w-[46.5rem] lg:-top-[17vh] lg:-right-[8vw] xl:-top-[25vh] xl:-right-[6vw] xl:h-[58rem] xl:w-[58rem] 2xl:-top-[25vh] 2xl:-right-[8vw] 2xl:h-[68rem] 2xl:w-[68rem]"
        style={{ y: topY }}
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="1000"
          height="1000"
          viewBox="0 0 1000 1000"
          className="h-full w-full"
          initial={{ opacity: 0, x: 50, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: PORTFOLIO_EASE }}
        >
          <defs>
            <radialGradient
              id="ambient-bg-gradient-1"
              cx="418.5665"
              cy="225.9685"
              r="499.9326"
              fx="866.8251"
              fy="4.6162"
              gradientTransform="matrix(-0.6935 0.7207 -0.7207 -0.6935 953.1126 355.0528)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#CEC4EF" />
              <stop offset="1" stopColor="#CEC4EF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle fill="url(#ambient-bg-gradient-1)" cx="500" cy="500" r="500" />
        </motion.svg>
      </motion.div>

      <motion.div
        className="absolute top-[60vh] -left-[40vw] h-[32rem] w-[32rem] md:top-[70vh] md:-left-[20vw] lg:top-[70vh] lg:-left-[8vw] 2xl:top-[60vh] 2xl:-left-[8vw] 2xl:h-[42.5rem] 2xl:w-[42.5rem]"
        style={{ y: bottomY }}
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="429.6"
          height="429.6"
          viewBox="0 0 429.6 429.6"
          className="h-full w-full"
          initial={{ opacity: 0, x: -50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: PORTFOLIO_EASE }}
        >
          <defs>
            <radialGradient
              id="ambient-bg-gradient-2"
              cx="2213.9312"
              cy="-11537.4219"
              r="214.85"
              fx="2393.6191"
              fy="-11419.6494"
              gradientTransform="matrix(0.01902285 0.9998 0.9998 -0.01954636 11706.5303 -2223.4016)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#CEC4EF" />
              <stop offset="1" stopColor="#CEC4EF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            fill="url(#ambient-bg-gradient-2)"
            d="M63,63C146.9-21,282.9-21,366.8,62.9s83.8,219.9-0.1,303.8s-219.9,83.9-303.8,0.1S-20.9,146.9,63,63z"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
}
