"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCelebration } from "@/hooks/useCelebration";

export const BuntingBanner: React.FC = () => {
  const { step } = useCelebration();
  const showBanner = step >= 4;

  const topRow = "HAPPY".split("");
  const bottomRow = "BIRTHDAY".split("");

  // Pastel flag colors
  const flagColors = [
    "bg-[#ffadad]", // Pink
    "bg-[#ffd6a5]", // Peach
    "bg-[#fdffb6]", // Pale yellow
    "bg-[#caffbf]", // Mint
    "bg-[#9bf6ff]", // Ice blue
    "bg-[#a0c4ff]", // Sky blue
    "bg-[#bdb2ff]", // Lavender
    "bg-[#ffc6ff]", // Cotton candy
  ];

  return (
    <AnimatePresence>
      {showBanner && (
        <div key="bunting-banner-wrapper" className="absolute top-[80px] md:top-[90px] left-0 w-full flex flex-col items-center gap-1 md:gap-3 pointer-events-none z-20 select-none">
          {/* Top Row: HAPPY */}
          <motion.div
            initial={{ y: -250, rotate: -5, opacity: 0 }}
            animate={{
              y: 0,
              rotate: 0,
              opacity: 1,
              transition: { type: "spring", stiffness: 80, damping: 12, delay: 0.1 }
            }}
            exit={{ y: -250, opacity: 0, transition: { duration: 0.5 } }}
            className="flex items-start justify-center px-4 relative"
          >
            {/* Thread line */}
            <div className="absolute top-2 left-10 right-10 h-[1.5px] bg-[#3a3a4d]/40 rounded-full border-t border-dashed border-white/20" />
            
            <div className="flex gap-2 pt-2">
              {topRow.map((letter, idx) => {
                const colorClass = flagColors[idx % flagColors.length];
                return (
                  <div
                    key={`top-${idx}`}
                    className="flex flex-col items-center"
                    style={{
                      transformOrigin: "top center",
                      animation: "sway 4.5s ease-in-out infinite alternate",
                      animationDelay: `${idx * 0.15}s`,
                    }}
                  >
                    {/* Tiny hang peg */}
                    <div className="w-1.5 h-1.5 bg-[#4a4a5d] rounded-full z-10" />
                    {/* Bunting Triangle Flag */}
                    <div
                      className={`w-9 h-11 md:w-14 md:h-18 ${colorClass} text-slate-800 font-fredoka font-bold text-lg md:text-2xl flex items-center justify-center shadow-lg relative -mt-0.5`}
                      style={{
                        clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)",
                        filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.15))",
                      }}
                    >
                      {/* Subtly offset text upward to look centered in the triangle */}
                      <span className="pb-2 md:pb-4 select-none drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]">
                        {letter}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Bottom Row: BIRTHDAY */}
          <motion.div
            initial={{ y: -300, rotate: 5, opacity: 0 }}
            animate={{
              y: 0,
              rotate: 0,
              opacity: 1,
              transition: { type: "spring", stiffness: 70, damping: 11, delay: 0.3 }
            }}
            exit={{ y: -300, opacity: 0, transition: { duration: 0.5 } }}
            className="flex items-start justify-center px-4 relative mt-1 md:mt-2"
          >
            {/* Thread line */}
            <div className="absolute top-2 left-6 right-6 h-[1.5px] bg-[#3a3a4d]/40 rounded-full border-t border-dashed border-white/20" />

            <div className="flex gap-1.5 md:gap-2 pt-2">
              {bottomRow.map((letter, idx) => {
                const colorClass = flagColors[(idx + 3) % flagColors.length];
                return (
                  <div
                    key={`bottom-${idx}`}
                    className="flex flex-col items-center"
                    style={{
                      transformOrigin: "top center",
                      animation: "sway 5s ease-in-out infinite alternate",
                      animationDelay: `${idx * 0.12 + 0.3}s`,
                    }}
                  >
                    {/* Tiny hang peg */}
                    <div className="w-1.5 h-1.5 bg-[#4a4a5d] rounded-full z-10" />
                    {/* Bunting Triangle Flag */}
                    <div
                      className={`w-8 h-10 md:w-13 md:h-17 ${colorClass} text-slate-800 font-fredoka font-bold text-base md:text-xl flex items-center justify-center shadow-lg relative -mt-0.5`}
                      style={{
                        clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)",
                        filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.15))",
                      }}
                    >
                      <span className="pb-2 md:pb-4 select-none drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]">
                        {letter}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BuntingBanner;
