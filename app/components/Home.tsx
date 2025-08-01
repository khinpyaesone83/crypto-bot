import React from "react";
import AnimatedText from "./AnimatedText";
import SplineViewer from "./SplineViewer";
import { motion } from "framer-motion";
import AnimatedText2 from "./AnimatedText2";
import AnimatedCard from "./AnimatedCard";
import SlideInText from "./SlideInText";
import SlideInText2 from "./SlideInText2";
import AnimatedPhone from "./AnimatedPhone";
import AnimatedFooter from "./AnimatedFooter";

const HomePage = () => {
  return (
    <>
      <main className="min-h-screen bg-gradient-to-b from-[#3a3f4c] to-[#1a1d24] text-white font-sans relative overflow-hidden">
        {/* Top Bar */}
        {/* <div className="absolute top-90 w-full px-8 flex justify-between text-sm opacity-70">
          <div className="space-x-20 font-semibold">
            <span>05.24.2024</span>
            <span>Version 032 Pro</span>
            <span className="underline">What's New</span>
          </div>
        </div> */}
        <AnimatedText2 />

        {/* Main Content */}
        <div className="flex flex-col items-center justify-center text-center min-h-screen relative z-10">
          {/* <div className="relative w-[350px] h-[80vh] rounded-[50px] border-4 border-white mx-auto overflow-hidden bg-black/20 z-999">
          
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[60px] h-[20px] bg-white rounded-full z-30"></div>

            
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
              <button className="bg-white text-black font-bold py-2 px-6 rounded-full shadow-md">
                Start
              </button>
            </div>
          </div> */}
          <AnimatedPhone />

          {/* Robot Background Image */}
          <SplineViewer />

          {/* App Download Box (Bottom Left) */}
          <AnimatedCard />

          <AnimatedFooter />
          {/* Scroll Instruction (Bottom Center) */}
          <div className="absolute bottom-6 right-8 text-xs text-gray-300">
            <div className="text-base">Home</div>
            <div className="text-lg text-white animate-bounce mt-1">
              ↓ Scroll to Explore
            </div>
          </div>
        </div>

        {/* Side Info Texts */}
        <div className="absolute left-8 top-1/2 mt-20 -translate-y-1/2 text-left space-y-2 text-gray-200">
          {/* <h2 className="text-3xl ">What is Bitcon?</h2>
          <p className="text-3xl opacity-40">- Bitcoin is ...</p> */}
          <SlideInText />
        </div>
        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-right space-y-2 text-gray-200">
          {/* <p className="max-w-xs text-sm">
            Advanced robotic instructor is designed to simplify and demystify
            complex concepts related to digital currencies, blockchain
            technology, and decentralized finance.
          </p> */}
          <AnimatedText />
          <div className=" absolute top-30">
            <SlideInText2 />
          </div>

          {/* <div className="text-white font-mono text-lg sm:text-xl tracking-wide drop-shadow-[0_0_1px_rgba(255,255,255,0.4)]">
            Current $ rate in €
            <div className="text-sm text-gray-400 mt-1">
              -17.06.2024 - 0.94 €
            </div>
          </div> */}
          {/* <p className="pt-4 text-md font-semibold">
            Current $ rate in € <br />
            <span className="text-xs text-gray-400">- 17.06.2024 - 0.94 €</span>
          </p> */}
        </div>
      </main>
    </>
  );
};

export default HomePage;
