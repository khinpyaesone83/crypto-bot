"use client";

import { motion } from "framer-motion";

export default function SlideInText() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 50 }} // Start off-screen to the right
        animate={{ opacity: 1, x: 0 }} // Slide into place
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-3xl ">What is Bitcon?</h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 50 }} // Start off-screen to the right
        animate={{ opacity: 1, x: 0 }} // Slide into place
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <p className="text-3xl opacity-40">- Bitcoin is ...</p>
      </motion.div>
    </>
  );
}
