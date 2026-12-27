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
          className={`loader${fadingOut ? " loaded" : ""}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <div
            id="loaderContent"
            className={`loader__content${fadingOut ? " fade-out" : ""}`}
          >
            <div className="loader__shadow" />
            <div className="loader__box" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
