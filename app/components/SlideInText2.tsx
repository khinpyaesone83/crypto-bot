"use client";

import { motion } from "framer-motion";
import { Press_Start_2P } from "next/font/google";

const pixelFont = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
});

export default function SlideInText2() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 50 }} // Start off-screen to the right
        animate={{ opacity: 1, x: 0 }} // Slide into place
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="text-white font-mono text-4xl tracking-wide drop-shadow-[0_0_1px_rgba(255,255,255,0.4)]">
          Current $ rate in €
          <div className="text-2xl opacity-40 text-gray-400 mt-1">
            -17.06.2024 - 0.94 €
          </div>
        </div>
      </motion.div>
    </>
  );
}
