"use client";
import React from "react";

import { motion } from "framer-motion";
const AnimatedPhone = () => {
  return (
    <motion.div
      // className="absolute bottom-10 left-8 bg-white/10 backdrop-blur-md p-4 rounded-xl flex items-center gap-4 border border-white/20"
      initial={{ opacity: 0, y: 0 }} // Start faded + below
      animate={{ opacity: 1, y: 0 }} // Animate to normal position
      transition={{ delay: 1.2, duration: 1, ease: "easeOut" }} // Smooth motion
    >
      <div className="relative w-[350px] h-[80vh] rounded-[50px] border-4 border-white mx-auto overflow-hidden bg-black/20 z-999">
        {/* <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[60px] h-[20px] bg-white rounded-full z-30"></div> */}
        <div className="absolute top-3 left-[45%] w-[60px] h-[20px] bg-white rounded-full z-30"></div>

        <div className="absolute top-10 left-35 -translate-x-1/2 z-20 w-[260px] rounded-2xl bg-black/40 backdrop-blur-md px-4 py-4 flex flex-col items-center text-white">
          <div className="flex items-center gap-2 text-sm mb-1">
            <span>👊 You +</span>
            <div className="w-6 h-6 rounded-full bg-white overflow-hidden">
              <img
                src="/robot.webp"
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <span>=</span>
          </div>
          <div className="text-white text-xl font-light">Crypto Expert</div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <button className="bg-white w-[300px] text-black font-bold py-3 px-6 rounded-full shadow-md">
            Start
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default AnimatedPhone;
