"use client";

import { motion } from "framer-motion";

export default function AnimatedCard() {
  return (
    <motion.div
      className="absolute bottom-10 left-8 bg-white/10 backdrop-blur-md p-4 rounded-xl flex items-center gap-4 border border-white/20"
      initial={{ opacity: 0, y: 30 }} // Start faded + below
      animate={{ opacity: 1, y: 0 }} // Animate to normal position
      transition={{ duration: 0.6, ease: "easeOut" }} // Smooth motion
    >
      <img
        src="/robot.webp"
        className="w-10 h-10 object-cover rounded-full"
        alt="Robot"
      />
      <div>
        <div className="text-lg">Hi, I'm CRYBOT PRO 👋</div>
        <div className="text-sm text-gray-300">
          I'll tell you about cryptocurrency
        </div>
        <button className="mt-2 bg-black text-white px-5 py-3 rounded-full text-sm">
           Download App
        </button>
      </div>
    </motion.div>
  );
}
