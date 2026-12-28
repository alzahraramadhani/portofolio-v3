"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Loader() {
  const [fadingOut, setFadingOut] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, 450);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 750);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="loader"
          className={`fixed inset-0 z-[9999] transition-all duration-[600ms] ease-in-out ${
            fadingOut
              ? "pointer-events-none invisible bg-base opacity-0"
              : "visible bg-base-tint opacity-100"
          }`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <div
            id="loaderContent"
            className={`absolute top-1/2 left-1/2 h-[60px] w-[40px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-[300ms] ease-in-out ${
              fadingOut ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="animate-loader-shadow bg-base-shade absolute top-[49px] left-0 h-[5px] w-[40px] rounded-full" />
            <div className="animate-loader-jump h-[40px] w-[40px] rounded-[10px] bg-[linear-gradient(135deg,var(--accent)_0%,var(--secondary)_100%)]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
