import React from "react";
import { motion } from "framer-motion";

interface PageTransitionProps {
  children: React.ReactNode;
}

const animationVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 }
};

const transitionConfig = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number] // Custom ease-out
};

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={animationVariants}
      transition={transitionConfig}
    >
      {children}
    </motion.div>
  );
};
