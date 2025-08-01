"use client";

import { motion } from "framer-motion";

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.4,
    },
  },
};

export const lineVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function AnimatedText() {
  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex gap-30"
      >
        <motion.div
          variants={lineVariants}
          className="max-w-xs text-sm text-left opacity-40"
        >
          I'm is
        </motion.div>
        <motion.div
          variants={lineVariants}
          className="max-w-xs text-sm text-left"
        >
          Advanced robotic instructor is designed to simplify and demystify
          complex concepts related to digital currencies, blockchain technology,
          and decentralized finance.
        </motion.div>
      </motion.div>
    </>
  );
}
