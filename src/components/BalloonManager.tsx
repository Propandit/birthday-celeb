"use client";

import React, { useEffect, useRef, useState } from "react";
import { useCelebration } from "@/hooks/useCelebration";
import { config } from "@/config";
import { AnimatePresence, motion } from "framer-motion";

interface BalloonState {
  id: number;
  letter: string;
  color: string;
  gradient: string;
  size: number;
  // Physics properties
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  angularSpeed: number;
  swayOffset: number;
  isPopped: boolean;
}

export const BalloonManager: React.FC = () => {
  const { step, triggerConfetti, isGameActive, score, setScore, isWishMade, isMobile } = useCelebration();
  const showBalloons = step >= 5;

  const letters = config.balloonLetters.split("");
  const containerRef = useRef<HTMLDivElement>(null);
  const balloonsRef = useRef<BalloonState[]>([]);
  const elementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const requestRef = useRef<number | null>(null);
  
  const [balloons, setBalloonsState] = useState<BalloonState[]>([]);

  // Balloon colors (rich translucent gradients with highlights)
  const balloonColors = [
    { name: "pink", grad: "radial-gradient(circle at 35% 35%, #ffccd5 0%, #ff85a1 40%, #ff477e 85%, #b5179e 100%)", hex: "#ff477e" },
    { name: "blue", grad: "radial-gradient(circle at 35% 35%, #e0f2fe 0%, #7dd3fc 40%, #38bdf8 85%, #0284c7 100%)", hex: "#38bdf8" },
    { name: "gold", grad: "radial-gradient(circle at 35% 35%, #fef3c7 0%, #fcd34d 40%, #fbbf24 85%, #d97706 100%)", hex: "#fbbf24" },
    { name: "purple", grad: "radial-gradient(circle at 35% 35%, #f3e8ff 0%, #d8b4fe 40%, #c084fc 85%, #7e22ce 100%)", hex: "#c084fc" },
    { name: "mint", grad: "radial-gradient(circle at 35% 35%, #dcfce7 0%, #86efac 40%, #4ade80 85%, #15803d 100%)", hex: "#4ade80" },
    { name: "peach", grad: "radial-gradient(circle at 35% 35%, #ffedd5 0%, #fdbb2d 40%, #ff8c42 85%, #e85d04 100%)", hex: "#ff8c42" },
    { name: "violet", grad: "radial-gradient(circle at 35% 35%, #fae8ff 0%, #f0abfc 40%, #e879f9 85%, #a21caf 100%)", hex: "#e879f9" },
  ];

  // Initialize balloons once
  useEffect(() => {
    if (!showBalloons) {
      balloonsRef.current = [];
      setBalloonsState([]);
      return;
    }

    if (balloonsRef.current.length > 0) return; // already initialized

    const width = typeof window !== "undefined" ? window.innerWidth : 800;
    const height = typeof window !== "undefined" ? window.innerHeight : 600;
    
    // Reduce count on mobile to avoid clutter
    const lettersToUse = isMobile ? letters.slice(0, 5) : letters;

    const initialBalloons: BalloonState[] = lettersToUse.map((letter, idx) => {
      const col = balloonColors[idx % balloonColors.length];
      return {
        id: idx,
        letter,
        color: col.hex,
        gradient: col.grad,
        size: Math.random() * 12 + (isMobile ? 50 : 60), // slightly smaller balloons
        // Spawn scattered at the bottom off-screen to float up
        x: Math.random() * (width - 100) + 50,
        y: height + Math.random() * 200 + 50,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -1.2 - Math.random() * 0.8, // floating up
        angle: (Math.random() - 0.5) * 10,
        angularSpeed: (Math.random() - 0.5) * 0.2,
        swayOffset: Math.random() * 100,
        isPopped: false,
      };
    });

    balloonsRef.current = initialBalloons;
    setBalloonsState([...initialBalloons]);
  }, [showBalloons, isMobile]);

  // Main animation frame loop for Step 4-6 (Floating) and Step 7-9 (Arranging / Pop Game)
  useEffect(() => {
    if (!showBalloons) return;

    const loop = (timestamp: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const timeSec = timestamp / 1000;
      
      const isArranged = step === 7;
      const isRestrictedEdgeFloat = step === 9 && !isGameActive;

      balloonsRef.current.forEach((b, idx) => {
        if (b.isPopped) return;

        const el = elementsRef.current[idx];
        if (!el) return;

        if (isArranged) {
          // STEP 7: Arrange balloons horizontally in a neat wave curve
          // Calculate grid slot coordinates
          const totalWidth = Math.min(width * 0.9, balloonsRef.current.length * 75);
          const startX = (width - totalWidth) / 2;
          const stepX = balloonsRef.current.length > 1 ? totalWidth / (balloonsRef.current.length - 1) : 0;
          
          const targetX = startX + idx * stepX;
          // Curve layout (slight arc in the center)
          const midIdx = (balloonsRef.current.length - 1) / 2;
          const distFromCenter = idx - midIdx;
          const arcOffset = -Math.pow(distFromCenter, 2) * (width > 640 ? 1.5 : 0.8);
          
          const targetY = (width > 640 ? 160 : 130) + arcOffset + Math.sin(timeSec * 2.5 + idx) * 8; // gentle hovering sway

          // Lerp position for smooth landing
          b.x += (targetX - b.x) * 0.08;
          b.y += (targetY - b.y) * 0.08;
          b.angle += (0 - b.angle) * 0.1; // upright
        } else if (isRestrictedEdgeFloat) {
          // STEP 9: Edge floating strictly to leave center clear (no overlap with title/cake)
          const isLeftPool = idx % 2 === 0;
          const speedFactor = isWishMade ? 0.12 : 0.25; // Slower drift in keepsake mode

          b.vx += (Math.random() - 0.5) * 0.03;
          b.vy += (Math.random() - 0.5) * 0.03;

          // Limit speed
          b.vx = Math.max(-0.4, Math.min(0.4, b.vx));
          b.vy = Math.max(-0.3, Math.min(0.3, b.vy));

          b.x += b.vx * speedFactor;
          b.y += b.vy * speedFactor;

          // Gentle rotation sway
          b.angle = Math.sin(timeSec * 1.5 + b.swayOffset) * 6;

          // Bound within left/right 25% of viewport
          const pad = b.size / 2 + 10;
          if (isLeftPool) {
            const leftLimit = pad;
            const rightLimit = width * 0.25;
            if (b.x < leftLimit) { b.x = leftLimit; b.vx *= -0.8; }
            else if (b.x > rightLimit) { b.x = rightLimit; b.vx *= -0.8; }
          } else {
            const leftLimit = width * 0.75;
            const rightLimit = width - pad;
            if (b.x < leftLimit) { b.x = leftLimit; b.vx *= -0.8; }
            else if (b.x > rightLimit) { b.x = rightLimit; b.vx *= -0.8; }
          }

          // Vertical bounds (avoid lights top and toolbar bottom)
          const topLimit = 150;
          const bottomLimit = height - 130;
          if (b.y < topLimit) { b.y = topLimit; b.vy *= -0.8; }
          else if (b.y > bottomLimit) { b.y = bottomLimit; b.vy *= -0.8; }
        } else {
          // STEP 4-6 or MINI GAME: Float naturally, bouncing off edges
          b.vy += ( -1.0 - b.vy ) * 0.02; // soft terminal speed upward
          
          // Apply sway forces
          b.vx += Math.sin(timeSec * 2 + b.swayOffset) * 0.05;

          // Update position
          b.x += b.vx;
          b.y += b.vy;
          b.angle += b.angularSpeed;

          // Boundary constraints and elastic bounce
          const pad = b.size / 2 + 10;
          if (b.x < pad) {
            b.x = pad;
            b.vx *= -0.8;
          } else if (b.x > width - pad) {
            b.x = width - pad;
            b.vx *= -0.8;
          }

          // Top boundary
          if (b.y < pad + 30) { // Keep space below top fairy lights
            b.y = pad + 30;
            b.vy *= -0.5;
            b.vy += 0.2; // nudge down
          } else if (b.y > height + 300) {
            // Re-spawn bottom if went too far down
            b.y = height + 10;
            b.vy = -1 - Math.random();
          }
        }

        // Apply transformations directly to DOM for optimal 60fps rendering
        el.style.transform = `translate3d(${b.x - b.size / 2}px, ${b.y - b.size / 2}px, 0) rotate(${b.angle}deg)`;
      });

      requestRef.current = requestAnimationFrame(loop);
    };

    requestRef.current = requestAnimationFrame(loop);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [showBalloons, step, isGameActive, isWishMade, balloons.length]);

  const handlePop = (idx: number) => {
    if (!isGameActive) return;
    
    // Trigger pop
    const updated = [...balloonsRef.current];
    if (updated[idx].isPopped) return;
    
    updated[idx].isPopped = true;
    balloonsRef.current = updated;
    setBalloonsState(updated);
    
    setScore(score + 1);
    triggerConfetti();

    // Re-spawn balloon after 2.5 seconds to keep the game fun!
    setTimeout(() => {
      if (!isGameActive) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const col = balloonColors[Math.floor(Math.random() * balloonColors.length)];
      
      const refreshed = [...balloonsRef.current];
      refreshed[idx] = {
        ...refreshed[idx],
        isPopped: false,
        x: Math.random() * (width - 100) + 50,
        y: height + 50,
        vx: (Math.random() - 0.5) * 2,
        vy: -1.5 - Math.random() * 1.5,
        color: col.hex,
        gradient: col.grad,
      };
      
      balloonsRef.current = refreshed;
      setBalloonsState(refreshed);
    }, 2500);
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-15"
    >
      {balloons.map((b, idx) => {
        const revealLetter = step >= 7 && !isGameActive;

        return (
          <AnimatePresence key={b.id}>
            {!b.isPopped && (
              <div
                key={`balloon-item-${b.id}`}
                ref={(el) => {
                  elementsRef.current[idx] = el;
                }}
                onClick={() => handlePop(idx)}
                className={`absolute pointer-events-auto cursor-pointer select-none transition-opacity duration-500`}
                style={{
                  width: `${b.size}px`,
                  height: `${b.size * 1.2}px`,
                  opacity: showBalloons ? 1 : 0,
                }}
              >
                {/* Balloon Body */}
                <div
                  className="w-full h-[85%] rounded-full relative flex items-center justify-center border border-white/5"
                  style={{
                    background: b.gradient,
                    boxShadow: `inset 4px 6px 12px rgba(255,255,255,0.4), inset -4px -6px 12px rgba(0,0,0,0.3), 0 10px 20px rgba(0,0,0,0.15)`,
                  }}
                >
                  {/* Balloon Highlight Shine */}
                  <div className="absolute top-[8%] left-[18%] w-[18px] h-[10px] bg-white/60 rounded-full rotate-[-30deg] blur-[0.5px]" />

                  {/* Letter/Character inside */}
                  <div
                    className={`font-fredoka text-white text-center font-bold font-sans pointer-events-none transition-all duration-700 ease-out`}
                    style={{
                      fontSize: `${b.size * 0.45}px`,
                      opacity: revealLetter ? 1 : 0.08,
                      transform: revealLetter ? "scale(1)" : "scale(0.7)",
                      textShadow: "1px 2px 4px rgba(0,0,0,0.4), 0 0 12px rgba(255,255,255,0.5)",
                    }}
                  >
                    {b.letter}
                  </div>
                </div>

                {/* Knot / Tail */}
                <div
                  className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] mx-auto relative z-10"
                  style={{
                    borderBottomColor: b.color,
                    marginTop: "-1px",
                  }}
                />

                {/* Swaying String using SVG */}
                <svg
                  className="w-10 h-16 mx-auto overflow-visible"
                  style={{ marginTop: "-2px" }}
                >
                  <path
                    d="M 20,0 Q 25,20 15,40 T 20,60"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.4)"
                    strokeWidth="1"
                    strokeDasharray="2,2"
                    style={{
                      transformOrigin: "top center",
                      animationName: "sway",
                      animationDuration: "2s",
                      animationTimingFunction: "ease-in-out",
                      animationIterationCount: "infinite",
                      animationDirection: "alternate",
                    }}
                  />
                </svg>
              </div>
            )}
          </AnimatePresence>
        );
      })}
    </div>
  );
};

export default BalloonManager;
