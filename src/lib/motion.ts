export const PORTFOLIO_EASE = [0.23, 0.65, 0.74, 1.09] as const;

export const HEADLINE_CONTAINER_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.45,
    },
  },
};

export const HEADLINE_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: PORTFOLIO_EASE },
  },
};
