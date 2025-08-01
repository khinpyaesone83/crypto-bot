"use client";

import { motion } from "framer-motion";

const lines = ["05.24.2024", "Version 032 Pro", "What's New"];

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

export default function AnimatedText2() {
  return (
    <>
      <motion.div
        className="space-y-2 text-center text-xl font-semibold"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute top-90 w-full px-8 flex justify-between text-sm opacity-70">
          <div className="flex gap-10 font-semibold">
            <motion.div variants={lineVariants}>05.24.2024</motion.div>
            <motion.div variants={lineVariants}>Version 032 Pro</motion.div>
            <motion.div variants={lineVariants} className="underline">
              What's New
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
