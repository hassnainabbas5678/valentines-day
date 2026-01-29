export const easePremium = [0.16, 1, 0.3, 1];

export const pageMotion = {
  initial: { opacity: 0, y: 22, scale: 0.985, filter: "blur(12px)" },
  animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, y: -18, scale: 0.99, filter: "blur(12px)" },
  transition: { duration: 0.7, ease: easePremium }
};

export const revealUp = {
  initial: { opacity: 0, y: 18, filter: "blur(10px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-10% 0px -10% 0px" },
  transition: { duration: 0.75, ease: easePremium }
};

export const softPop = {
  whileHover: { scale: 1.04 },
  whileTap: { scale: 0.98 }
};
