"use client";

import React, { useState, useEffect } from "react";
import { useCelebration } from "@/hooks/useCelebration";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Award, X, Sparkles } from "lucide-react";

export const BalloonPopGame: React.FC = () => {
  const {
    step,
    score,
    setScore,
    isGameActive,
    setIsGameActive,
    triggerConfetti,
  } = useCelebration();

  const [timeLeft, setTimeLeft] = useState(30);
  const [highScore, setHighScore] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  // Load high score from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("birthday_game_highscore");
      if (saved) {
        setHighScore(parseInt(saved, 10));
      }
    }
  }, []);

  // Timer countdown loop
  useEffect(() => {
    if (!isGameActive) return;

    if (timeLeft === 0) {
      // Game ended
      setIsGameActive(false);
      setShowSummary(true);
      triggerConfetti();
      
      // Update high score
      if (score > highScore) {
        setHighScore(score);
        if (typeof window !== "undefined") {
          localStorage.setItem("birthday_game_highscore", score.toString());
        }
      }
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isGameActive, timeLeft, score, highScore, setIsGameActive]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setShowSummary(false);
    setIsGameActive(true);
    triggerConfetti();
  };

  const closeSummary = () => {
    setShowSummary(false);
  };

  // Reset timer reactive loop when game starts externally
  useEffect(() => {
    if (isGameActive) {
      setTimeLeft(30);
      setShowSummary(false);
    }
  }, [isGameActive]);

  return (
    <>
      {/* Game Status Banner (Top center while active) */}
      <AnimatePresence>
        {isGameActive && (
          <motion.div
            key="game-status-banner"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 20, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-45 w-[90%] max-w-[280px] pointer-events-none"
          >
            <div className="glass-panel-dark border border-white/10 rounded-2xl py-3 px-5 flex items-center justify-between text-center shadow-2xl">
              <div>
                <span className="block font-nunito text-[9px] uppercase tracking-wider text-white/50">Time Left</span>
                <span className={`font-fredoka text-xl font-bold ${timeLeft <= 5 ? "text-red-400 animate-pulse" : "text-white"}`}>
                  {timeLeft}s
                </span>
              </div>
              
              <div className="w-[1px] h-8 bg-white/10" />

              <div>
                <span className="block font-nunito text-[9px] uppercase tracking-wider text-white/50">Score</span>
                <span className="font-fredoka text-xl font-bold text-pink-400">
                  {score}
                </span>
              </div>
            </div>
            <div className="text-center font-nunito text-[10px] text-white/40 mt-2">
              Tap floating balloons to pop them!
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Summary Modal */}
      <AnimatePresence>
        {showSummary && (
          <motion.div
            key="game-summary-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center z-50 p-4 select-none"
          >
            <div className="absolute inset-0" onClick={closeSummary} />

            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="glass-panel-dark border border-white/10 p-6 md:p-8 rounded-3xl w-full max-w-[340px] text-center flex flex-col items-center gap-5 relative z-51 shadow-2xl"
            >
              {/* Close Icon */}
              <button
                onClick={closeSummary}
                className="absolute top-4 right-4 text-white/50 hover:text-white cursor-pointer active:scale-95 transition-all"
                aria-label="Close summary"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Icon */}
              <div className="w-14 h-14 bg-pink-500/20 rounded-full flex items-center justify-center text-pink-400 relative">
                <Sparkles className="w-6 h-6 animate-spin-slow" />
              </div>

              {/* Game details */}
              <div>
                <h3 className="font-fredoka text-xl text-yellow-300 font-bold tracking-wide">
                  Time's Up! ⏱️
                </h3>
                <p className="font-nunito text-xs text-white/70 mt-1">
                  You did amazing!
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  <div className="bg-white/5 rounded-xl p-3 flex justify-between items-center border border-white/5">
                    <span className="font-nunito text-sm text-white/70">Balloons Popped</span>
                    <span className="font-fredoka text-lg font-bold text-pink-400">{score}</span>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 flex justify-between items-center border border-white/5">
                    <span className="font-nunito text-sm text-white/70">High Score</span>
                    <span className="font-fredoka text-lg font-bold text-yellow-400">{highScore}</span>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 w-full mt-2">
                <button
                  onClick={startGame}
                  className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-fredoka text-xs py-2.5 rounded-xl font-bold cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Play Again
                </button>
                <button
                  onClick={closeSummary}
                  className="flex-1 glass-button text-white font-fredoka text-xs py-2.5 rounded-xl font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </>
  );
};

export default BalloonPopGame;
