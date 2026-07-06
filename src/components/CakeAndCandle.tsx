"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCelebration } from "@/hooks/useCelebration";
import { Sparkles } from "lucide-react";

export const CakeAndCandle: React.FC = () => {
  const { step, triggerConfetti, isWishMade, makeWish, isMobile } = useCelebration();
  const showCake = step >= 6 && step !== 9;
  const isCandleLit = step >= 7;

  const [flameLit, setFlameLit] = useState<boolean>(false);
  const [smokeActive, setSmokeActive] = useState<boolean>(false);
  const [frostingSparkle, setFrostingSparkle] = useState<{ x: number; y: number } | null>(null);

  // Hover state for the candle
  const [isCandleHovered, setIsCandleHovered] = useState<boolean>(false);

  // Auto-fading state for the wish-made badge
  const [showBadge, setShowBadge] = useState<boolean>(false);

  // Mouse position for gentle 3D tilt effect (not bobbing)
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [flameTilt, setFlameTilt] = useState(0);

  // Manage showBadge auto-fade after 5 seconds
  useEffect(() => {
    if (isWishMade) {
      setShowBadge(true);
      const timer = setTimeout(() => {
        setShowBadge(false);
      }, 5000);
      return () => clearTimeout(timer);
    } else {
      setShowBadge(false);
    }
  }, [isWishMade]);
  
  // Track candle state reactively based on context
  useEffect(() => {
    if (isWishMade) {
      setFlameLit(false);
      setSmokeActive(true);
      
      // Turn off smoke after 4 seconds
      const timer = setTimeout(() => {
        setSmokeActive(false);
      }, 4000);
      return () => clearTimeout(timer);
    } else {
      if (isCandleLit) {
        if (step === 9) {
          // Staggered candle ignition in the cinematic finale
          const timer = setTimeout(() => {
            setFlameLit(true);
          }, 2600);
          return () => clearTimeout(timer);
        } else {
          setFlameLit(true);
        }
        setSmokeActive(false);
      } else {
        setFlameLit(false);
      }
    }
  }, [isCandleLit, isWishMade, step]);

  // Handle 3D Parallax and Flame sway on mouse move
  useEffect(() => {
    let lastX = 0;
    
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const nx = (e.clientX / innerWidth) - 0.5;
      const ny = (e.clientY / innerHeight) - 0.5;
      
      setTilt({
        x: nx * 10,
        y: ny * -10,
      });

      const dx = e.clientX - lastX;
      const sway = Math.max(-12, Math.min(12, dx * 0.12));
      setFlameTilt(sway);
      lastX = e.clientX;
    };

    const handleMouseLeave = () => {
      setTilt({ x: 0, y: 0 });
      setFlameTilt(0);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    if (flameTilt === 0) return;
    const timeout = setTimeout(() => {
      setFlameTilt(0);
    }, 150);
    return () => clearTimeout(timeout);
  }, [flameTilt]);

  const handleCakeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setFrostingSparkle({ x, y });
    triggerConfetti();

    setTimeout(() => {
      setFrostingSparkle(null);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {showCake && (
        <div
          key="cake-container"
          className="absolute inset-0 flex flex-col items-center justify-end pb-[70px] md:pb-[90px] pointer-events-none z-10 select-none"
        >
          {/* Spacing container for floating tooltip / badge */}
          <div className="h-12 flex items-center justify-center mb-1">
            <AnimatePresence mode="wait">
              {flameLit && !isWishMade && (
                <motion.div
                  key="click-wish-tooltip"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="bg-pink-500/85 backdrop-blur-sm text-white font-fredoka text-[11px] px-4 py-1.5 rounded-full border border-pink-400/30 pointer-events-auto cursor-help shadow-lg flex items-center gap-1.5 font-bold"
                >
                  Click the candle to make a wish ✨
                </motion.div>
              )}
              {showBadge && (
                <motion.div
                  key="wish-made-badge"
                  initial={{ opacity: 0, y: -10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-yellow-500/95 backdrop-blur-sm text-white font-fredoka text-xs px-5 py-2 rounded-full border border-yellow-400/40 pointer-events-none shadow-xl flex items-center gap-1.5 font-bold uppercase tracking-wider animate-bounce"
                >
                  ✨ Wish Made ✨
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ y: 350, scale: 0.6, opacity: 0 }}
            animate={{
              y: 0,
              scale: 1,
              opacity: 1,
              transition: { type: "spring", stiffness: 60, damping: 12, delay: step === 9 ? 1.8 : 0.2 },
            }}
            exit={{ y: 350, scale: 0.6, opacity: 0, transition: { duration: 0.4 } }}
            onClick={handleCakeClick}
            className="relative pointer-events-auto cursor-pointer scale-70 sm:scale-85 md:scale-100"
            style={{
              transform: `perspective(800px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
              transformStyle: "preserve-3d",
              // Bob animation removed to keep the cake stable and elegant
            }}
          >
            {/* Click Sparkles Overlay */}
            {frostingSparkle && (
              <div
                className="absolute pointer-events-none z-40 text-pink-400 animate-ping"
                style={{ left: frostingSparkle.x, top: frostingSparkle.y }}
              >
                <Sparkles className="w-8 h-8 filter drop-shadow-[0_0_8px_#ff7b90]" />
              </div>
            )}

            {/* SVG Interactive Multi-Layer 3-Tier Cake */}
            <svg
              width="260"
              height="280"
              viewBox="0 0 260 280"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="overflow-visible filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.3)]"
            >
              {/* --- CANDLE --- */}
              {isCandleLit && (
                <g
                  className="candle-group cursor-pointer pointer-events-auto"
                  onMouseEnter={() => setIsCandleHovered(true)}
                  onMouseLeave={() => setIsCandleHovered(false)}
                  onClick={(e) => {
                    e.stopPropagation(); // prevent sparking the cake
                    if (flameLit && !isWishMade) {
                      makeWish();
                    }
                  }}
                  style={{
                    transform: isCandleHovered && flameLit ? "scale(1.08)" : "scale(1)",
                    transformOrigin: "130px 65px",
                    transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  }}
                >
                  {/* Candle Wick */}
                  <line x1="130" y1="45" x2="130" y2="33" stroke="#4a4a5d" strokeWidth="2" strokeLinecap="round" />

                  {/* Candle Body */}
                  <rect x="127" y="45" width="6" height="40" rx="2" fill="url(#candleGrad)" />
                  {/* Striped Overlays */}
                  <path d="M127 49 L133 53 M127 59 L133 63 M127 69 L133 73 M127 79 L133 83" stroke="#ff85a1" strokeWidth="2" />

                  {/* Flame Container */}
                  {flameLit && (
                    <g
                      style={{
                        transform: `translateX(130px) translateY(31px) rotate(${flameTilt}deg)`,
                        transformOrigin: "center bottom",
                        transition: "transform 0.15s ease-out",
                      }}
                    >
                      {/* Outer Flame Glow - Expands on hover */}
                      <circle
                        cx="0"
                        cy="-10"
                        r={isCandleHovered ? 18 : 14}
                        fill="#ff7b90"
                        opacity={isCandleHovered ? 0.55 : 0.35}
                        className="blur-[6px] transition-all duration-300"
                      />
                      
                      {/* Flame Outer Layer */}
                      <path
                        d="M0 0 C-8 -10 -10 -22 0 -34 C10 -22 8 -10 0 0 Z"
                        fill="url(#flameOuterGrad)"
                        className="flame-outer-elem"
                        style={{
                          filter: isCandleHovered ? "drop-shadow(0 0 16px #ff8c42)" : "drop-shadow(0 0 10px #ff8c42)",
                          transition: "all 0.3s ease",
                        }}
                      />

                      {/* Flame Inner Layer */}
                      <path
                        d="M0 -2 C-5 -9 -6 -18 0 -26 C6 -18 5 -9 0 -2 Z"
                        fill="url(#flameInnerGrad)"
                        className="flame-inner-elem"
                      />

                      {/* Flame Core (Blue base) */}
                      <ellipse cx="0" cy="-2" rx="3" ry="5" fill="#4cc9f0" opacity="0.9" />
                    </g>
                  )}

                  {/* Smoke (Extinguished) */}
                  {smokeActive && (
                    <>
                      <path
                        d="M130,28 Q125,15 135,5 T130,-15"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.4)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="smoke-trail"
                      />
                      {/* Glowing Ember Particles */}
                      <circle cx="130" cy="20" r="1.5" fill="#ffd6a5" className="animate-ping" style={{ animationDuration: '1.2s' }} />
                      <circle cx="127" cy="8" r="1" fill="#ffb7b2" className="animate-ping" style={{ animationDuration: '1.8s', animationDelay: '0.4s' }} />
                    </>
                  )}
                </g>
              )}

              {/* --- TOP TIER (Tier 3) --- */}
              {/* Body */}
              <path d="M 80 85 A 50 9 0 0 0 180 85 V 135 A 50 9 0 0 1 80 135 Z" fill="#fffdf9" />
              {/* Top Ellipse */}
              <ellipse cx="130" cy="85" rx="50" ry="9" fill="#ffffff" />
              {/* Drip Cream */}
              <path d="M 80 85 A 50 9 0 0 0 180 85 C 180 91 173 95 168 91 C 163 87 158 97 151 93 C 144 89 138 98 130 92 C 122 86 116 97 109 93 C 102 89 96 95 91 93 C 86 91 80 88 80 85 Z" fill="#fcd34d" />
              
              {/* --- MIDDLE TIER (Tier 2) --- */}
              {/* Body */}
              <path d="M 60 135 A 70 12 0 0 0 200 135 V 190 A 70 12 0 0 1 60 190 Z" fill="#ffd1dc" />
              {/* Top Ellipse */}
              <ellipse cx="130" cy="135" rx="70" ry="12" fill="#ffe3e8" />
              {/* Drip Cream */}
              <path d="M 60 135 A 70 12 0 0 0 200 135 C 200 142 191 146 186 142 C 181 138 174 150 166 145 C 158 140 149 152 140 144 C 132 136 122 148 114 143 C 106 138 96 148 88 143 C 80 138 70 149 62 144 C 54 139 60 137 60 135 Z" fill="#5e3c25" />

              {/* --- BOTTOM TIER (Tier 1) --- */}
              {/* Body */}
              <path d="M 40 190 A 90 15 0 0 0 220 190 V 245 A 90 15 0 0 1 40 245 Z" fill="#5e3c25" />
              {/* Top Ellipse */}
              <ellipse cx="130" cy="190" rx="90" ry="15" fill="#6d482f" />
              {/* Drip Cream */}
              <path d="M 40 190 A 90 15 0 0 0 220 190 C 220 198 211 202 206 198 C 201 194 194 205 186 201 C 178 197 170 206 162 201 C 154 196 144 208 136 200 C 128 192 118 204 110 199 C 102 194 92 204 84 199 C 76 194 66 205 58 200 C 50 195 40 193 40 190 Z" fill="#ff7b90" />

              {/* --- CHERRY ON TOP --- */}
              <circle cx="105" cy="83" r="7" fill="url(#cherryGrad)" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.25))" }} />
              <path d="M105 77 Q111 68 118 70" fill="none" stroke="#5c2630" strokeWidth="1" strokeLinecap="round" />

              {/* Sprinkles on Top Tier */}
              <rect x="110" y="81" width="4" height="1.5" rx="0.5" fill="#ff7b90" transform="rotate(30, 110, 81)" />
              <rect x="140" y="82" width="4" height="1.5" rx="0.5" fill="#4cc9f0" transform="rotate(-45, 140, 82)" />
              <rect x="155" y="80" width="4" height="1.5" rx="0.5" fill="#4ad66d" transform="rotate(15, 155, 80)" />

              {/* Sprinkles on Middle Tier */}
              <rect x="80" y="130" width="5" height="2" rx="1" fill="#ff7b90" transform="rotate(30, 80, 130)" />
              <rect x="110" y="132" width="5" height="2" rx="1" fill="#4cc9f0" transform="rotate(-15, 110, 132)" />
              <rect x="150" y="131" width="5" height="2" rx="1" fill="#4ad66d" transform="rotate(45, 150, 131)" />
              <rect x="170" y="133" width="5" height="2" rx="1" fill="#fbbf24" transform="rotate(-60, 170, 133)" />

              {/* Sprinkles on Bottom Tier */}
              <rect x="70" y="185" width="5" height="2" rx="1" fill="#f72585" transform="rotate(25, 70, 185)" />
              <rect x="100" y="187" width="5" height="2" rx="1" fill="#4cc9f0" transform="rotate(-35, 100, 187)" />
              <rect x="160" y="186" width="5" height="2" rx="1" fill="#4ad66d" transform="rotate(30, 160, 186)" />
              <rect x="180" y="188" width="5" height="2" rx="1" fill="#fbbf24" transform="rotate(-50, 180, 188)" />

              {/* --- PLATE --- */}
              <ellipse cx="130" cy="250" rx="110" ry="18" fill="url(#plateGrad)" style={{ filter: "drop-shadow(0 5px 10px rgba(0,0,0,0.15))" }} />
              <ellipse cx="130" cy="247" rx="98" ry="13" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />

              {/* GRADIENTS DEFINITION */}
              <defs>
                <linearGradient id="candleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="35%" stopColor="#ffd3e1" />
                  <stop offset="70%" stopColor="#ffb3c6" />
                  <stop offset="100%" stopColor="#ff85a1" />
                </linearGradient>
                <radialGradient id="cherryGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#ff4d6d" />
                  <stop offset="70%" stopColor="#c9184a" />
                  <stop offset="100%" stopColor="#590d22" />
                </radialGradient>
                <linearGradient id="frostingDripGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ff7b90" />
                  <stop offset="100%" stopColor="#ff4d6d" />
                </linearGradient>
                <linearGradient id="chocolateDripGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#7a5c43" />
                  <stop offset="100%" stopColor="#4e3629" />
                </linearGradient>
                <linearGradient id="plateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
                </linearGradient>
                <linearGradient id="flameOuterGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#ff7209" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#ffb703" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#fff3b0" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="flameInnerGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#e76f51" />
                  <stop offset="60%" stopColor="#f4a261" />
                  <stop offset="100%" stopColor="#e9c46a" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </div>
      )}

      <style jsx global>{`
        .smoke-trail {
          stroke-dasharray: 80;
          stroke-dashoffset: 80;
          animation: smoke-float 3s cubic-bezier(0.1, 0.8, 0.2, 1) forwards;
        }

        @keyframes smoke-float {
          0% {
            stroke-dashoffset: 80;
            opacity: 0.8;
            filter: blur(0.5px);
          }
          50% {
            opacity: 0.5;
            filter: blur(1.5px);
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0;
            filter: blur(3px);
            transform: translateY(-45px) scaleX(1.4);
          }
        }
      `}</style>
    </AnimatePresence>
  );
};

export default CakeAndCandle;
