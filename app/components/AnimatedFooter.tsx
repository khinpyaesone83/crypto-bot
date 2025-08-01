"use client";

import { motion } from "framer-motion";

export default function AnimatedFooter() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 0 }} // Start faded + below
      animate={{ opacity: 1, y: 0 }} // Animate to normal position
      transition={{ duration: 0.6, ease: "easeOut" }} // Smooth motion
    >
      <div className="absolute bottom-6 right-[40%] text-xs text-gray-300">
        <p className="text-base">@2025 CRYBOT PRO All rights Reserved</p>
      </div>
    </motion.div>
  );
}
