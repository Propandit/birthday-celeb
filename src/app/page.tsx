"use client";

import React, { useState, useEffect, useRef } from "react";
import { CelebrationProvider, useCelebration } from "@/hooks/useCelebration";
import { config } from "@/config";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, RotateCcw, Sparkle } from "lucide-react";

// Component imports
import StarsBackground from "@/components/StarsBackground";
import FairyLights from "@/components/FairyLights";
import BuntingBanner from "@/components/BuntingBanner";
import PhotoGallery from "@/components/PhotoGallery";
import BalloonManager from "@/components/BalloonManager";
import CakeAndCandle from "@/components/CakeAndCandle";
import StoryTyping from "@/components/StoryTyping";
import AudioController from "@/components/AudioController";
import BalloonPopGame from "@/components/BalloonPopGame";
import CelebrationEffects from "@/components/CelebrationEffects";
import CursorSparkles from "@/components/CursorSparkles";

function CelebrationPageContent() {
  const {
    step,
    setStep,
    nextStep,
    isRainbowMode,
    isGameActive,
    setIsGameActive,
    setScore,
    isPlayingMusic,
    setIsPlayingMusic,
    triggerConfetti,
    setOpenGalleryIndex,
  } = useCelebration();

  // Intro text typing state
  const [introText, setIntroText] = useState("");
  const fullIntroText = "Someone has been waiting to celebrate with you...";
  const introIdxRef = useRef(0);

  useEffect(() => {
    if (step !== 0) return;

    introIdxRef.current = 0;
    setIntroText("");
    const timer = setInterval(() => {
      if (introIdxRef.current < fullIntroText.length) {
        // Use slice so concurrent StrictMode runs set a deterministic substring
        // instead of appending to stale prev state, which causes garbled letters
        setIntroText(fullIntroText.slice(0, introIdxRef.current + 1));
        introIdxRef.current++;
      } else {
        clearInterval(timer);
      }
    }, 85);

    return () => clearInterval(timer);
  }, [step]);

  // Determine page background class based on current stage
  const getBgClassName = () => {
    if (isRainbowMode) {
      return "bg-gradient-to-br from-red-600 via-yellow-500 via-green-500 via-blue-500 to-purple-600 animate-pulse";
    }

    switch (step) {
      case 0:
      case 1:
        // Keep dark intro theme on step 1 — warm theme only reveals AFTER clicking "Light Up the Party"
        return "bg-gradient-to-b " + config.themeColors.darkBg;
      case 2:
        return "bg-gradient-to-b " + config.themeColors.warmBg;
      case 3:
      case 4:
      case 5:
      case 6:
        const gradIdx = (step - 3) % config.themeColors.gradientBg.length;
        return "bg-gradient-to-br " + config.themeColors.gradientBg[gradIdx] + " bg-gradient-mesh";
      case 7:
        return "bg-gradient-to-br " + config.themeColors.gradientBg[0] + " bg-gradient-mesh";
      case 8:
        return "bg-gradient-to-b from-[#080410] via-[#04020a] to-[#080410]";
      case 9:
      default:
        return "bg-gradient-to-b from-[#0c071d] via-[#05020c] to-[#0e0722]";
    }
  };

  // Staged primary button texts and actions
  const getButtonConfig = () => {
    switch (step) {
      case 0:
        return { text: "✨ Begin the Surprise", action: () => { nextStep(); } };
      case 1:
        return { text: "💡 Light Up the Party", action: () => { triggerConfetti(); nextStep(); } };
      case 2:
        return { 
          text: "🎵 Start the Celebration", 
          action: () => { 
            setIsPlayingMusic(true); 
            triggerConfetti(); 
            nextStep(); 
          } 
        };
      case 3:
        return { text: "🎈 Decorate the Party", action: () => { triggerConfetti(); nextStep(); } };
      case 4:
        return { text: "🎈 Release the Balloons", action: () => { triggerConfetti(); nextStep(); } };
      case 5:
        return { text: "🎂 Bring Out the Cake", action: () => { triggerConfetti(); nextStep(); } };
      case 6:
        return { text: "🕯️ Light the Candle", action: () => { triggerConfetti(); nextStep(); } };
      case 7:
        return { text: "✨ Make a Wish", action: () => { nextStep(); } };
      default:
        return null;
    }
  };

  const btnConfig = getButtonConfig();

  // Handle wish click separately to show a temporary wish fade
  const [wishMade, setWishMade] = useState(false);
  const handleWishClick = () => {
    setWishMade(true);
    triggerConfetti();
    
    // Smooth transition to story after 4 seconds
    setTimeout(() => {
      setStep(8);
      setWishMade(false);
    }, 4000);
  };

  return (
    <div
      className={`relative w-full min-h-screen flex flex-col items-center justify-between overflow-hidden transition-all duration-[2000ms] ${getBgClassName()}`}
    >
      {/* Background Starfield and ambient visual layers */}
      <StarsBackground />
      <FairyLights />
      <BuntingBanner />
      <PhotoGallery />
      <BalloonManager />
      <CakeAndCandle />
      <StoryTyping />
      
      {/* Extra floating nodes, confession widgets, & pop game elements */}
      <AudioController />
      <BalloonPopGame />
      <CelebrationEffects />
      <CursorSparkles />

      {/* STEP 0: INTRO SCREEN CONTENT */}
      <AnimatePresence>
        {step === 0 && (
          <motion.div
            key="intro-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-40 select-none"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.8 }}
              className="font-signika text-2xl md:text-4xl text-pink-200 font-semibold tracking-wide drop-shadow-md mb-8 h-10"
            >
              {introText}
              <span className="animate-blink font-light text-pink-400">|</span>
            </motion.h1>

            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 1, type: "spring", stiffness: 100 }}
              onClick={btnConfig?.action}
              whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(255, 123, 144, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 rounded-full font-fredoka text-base text-white tracking-widest uppercase border border-pink-500/25 bg-pink-500/10 backdrop-blur-md shadow-lg shadow-pink-500/10 cursor-pointer transition-all duration-300 flex items-center gap-2.5 font-bold"
            >
              Start
              <ArrowRight className="w-4 h-4 text-pink-300" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STEP 1-7: SEQUENTIAL FLOW CONTROLS */}
      <AnimatePresence mode="wait">
        {btnConfig && step > 0 && (
          <motion.div
            key={`step-controls-wrapper-${step}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-[40px] sm:bottom-[50px] left-1/2 transform -translate-x-1/2 z-40 w-full flex flex-col items-center justify-center select-none pointer-events-none"
          >
            {/* Display Wish Instruction */}
            {step === 7 && !wishMade && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-nunito text-xs text-white/70 bg-black/40 backdrop-blur-xs px-3 py-1 rounded-full border border-white/5 mb-3"
              >
                Close your eyes and make a silent wish! 🌟
              </motion.p>
            )}

            {step === 7 ? (
              // Step 7: Make a Wish triggers arranged letters
              !wishMade ? (
                <motion.button
                  key="wish-btn"
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleWishClick}
                  className="pointer-events-auto cursor-pointer px-8 py-3.5 rounded-full font-fredoka text-sm text-white border border-pink-500/35 bg-gradient-to-r from-pink-500 to-rose-400 font-bold shadow-lg shadow-rose-500/20 tracking-wider uppercase flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-yellow-200 animate-pulse" />
                  Make a Wish! ✨
                </motion.button>
              ) : (
                // Shown immediately after wish click (Wish fading screen)
                <motion.div
                  key="wish-msg"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center max-w-[280px]"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                    className="text-yellow-300 mb-2"
                  >
                    <Sparkle className="w-8 h-8 fill-yellow-300/30" />
                  </motion.div>
                  <p className="font-signika text-base text-yellow-200 font-semibold drop-shadow-md">
                    Wish captured in the stars... 🌠
                  </p>
                  <span className="font-nunito text-[10px] text-white/50 mt-1">
                    Loading your message next
                  </span>
                </motion.div>
              )
            ) : (
              // Step 1 to 6 primary navigation buttons
              <motion.button
                key={`btn-step-${step}`}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={btnConfig.action}
                className="pointer-events-auto cursor-pointer px-8 py-3.5 rounded-full font-fredoka text-sm text-white tracking-widest uppercase border border-white/10 bg-white/5 backdrop-blur-md font-bold shadow-xl shadow-black/15 transition-all duration-300 flex items-center gap-2"
              >
                {btnConfig.text}
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* GRAND FINALE UI OVERLAY (STEP 9 - TEXT ONLY) */}
      <AnimatePresence>
        {step === 9 && !isGameActive && (
          <motion.div
            key="grand-finale-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center px-6 z-30 select-none text-center pointer-events-none"
          >
            {/* Header Content placed below the bunting banner with staged delays */}
            <div className="flex flex-col items-center gap-2 md:gap-4 mt-[190px] sm:mt-[220px] md:mt-[240px] max-w-[90%] md:max-w-2xl">
              {/* <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                transition={{ type: "spring", stiffness: 80, damping: 10, delay: 1.0 }}
                className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/20 px-4 py-1.5 rounded-full text-pink-300 font-fredoka text-[11px] uppercase tracking-widest font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                Let's Celebrate!
              </motion.div> */}

              <motion.h1
                initial={{ y: -50, opacity: 0, filter: "blur(10px)" }}
                animate={{
                  y: 0,
                  opacity: 1,
                  filter: "blur(0px)",
                }}
                transition={{ type: "spring", stiffness: 50, damping: 12, delay: 1.3 }}
                className="font-fredoka text-3xl md:text-7xl font-bold bg-gradient-to-r from-pink-400 via-yellow-200 to-rose-400 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(236,72,153,0.3)] tracking-wider leading-tight"
              >
                HAPPY BIRTHDAY, {config.name.toUpperCase()}! ❤️
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 1.6 }}
                className="font-nunito text-[11px] md:text-sm text-pink-100 max-w-[280px] md:max-w-md"
              >
                Wishing you a magical day full of endless wonders, laughter, and all your favorite things!
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GRAND FINALE UI OVERLAY (STEP 9 - UNIFIED BOTTOM GLASS TOOLBAR DOCK) */}
      <AnimatePresence>
        {step === 9 && !isGameActive && (
          <motion.div
            key="finale-toolbar-dock"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ delay: 1.0, type: "spring", stiffness: 85, damping: 14 }}
            className="absolute bottom-[35px] md:bottom-[45px] left-1/2 transform -translate-x-1/2 z-40 w-[92%] max-w-[480px] pointer-events-auto"
          >
            <div className="glass-panel-dark border border-white/10 rounded-full px-4 py-2 flex items-center justify-between shadow-2xl gap-1 md:gap-4 select-none">
              {/* Play Balloon Popping Game Button */}
              <button
                onClick={() => {
                  setScore(0);
                  setIsGameActive(true);
                  triggerConfetti();
                }}
                className="flex-1 py-2 px-2.5 rounded-full font-fredoka text-[11px] md:text-xs text-white/90 hover:text-white hover:bg-white/5 flex items-center justify-center gap-1.5 transition-all cursor-pointer font-bold active:scale-95"
              >
                <span className="text-sm">🎈</span>
                <span className="hidden min-[400px]:inline whitespace-nowrap">Play Game</span>
              </button>

              <div className="w-[1px] h-6 bg-white/10" />

              {/* Replay Story Button */}
              <button
                onClick={() => {
                  setStep(8);
                }}
                className="flex-1 py-2 px-2.5 rounded-full font-fredoka text-[11px] md:text-xs text-white/90 hover:text-white hover:bg-white/5 flex items-center justify-center gap-1.5 transition-all cursor-pointer font-bold active:scale-95"
              >
                <span className="text-sm">💌</span>
                <span className="hidden min-[400px]:inline whitespace-nowrap">A Message from the Heart</span>
              </button>

              <div className="w-[1px] h-6 bg-white/10" />

              {/* View Memories Fullscreen Lightbox Button */}
              <button
                onClick={() => {
                  setOpenGalleryIndex(0);
                }}
                className="flex-1 py-2 px-2.5 rounded-full font-fredoka text-[11px] md:text-xs text-white/90 hover:text-white hover:bg-white/5 flex items-center justify-center gap-1.5 transition-all cursor-pointer font-bold active:scale-95"
              >
                <span className="text-sm">📸</span>
                <span className="hidden min-[400px]:inline whitespace-nowrap">Memories</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative footer label */}
      <span className="absolute bottom-2 text-[9px] font-mono text-white/10 tracking-widest select-none pointer-events-none">
        BIRTHDAY SITE CODES BY ANTIGRAVITY
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <CelebrationProvider>
      <CelebrationPageContent />
    </CelebrationProvider>
  );
}
