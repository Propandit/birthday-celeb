"use client";

import React, { useEffect, useState, useRef } from "react";
import { useCelebration } from "@/hooks/useCelebration";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
}

interface ShootingStar {
  id: number;
  x: number;
  y: number;
  angle: number;
  length: number;
  speed: number;
}

interface Firefly {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
}

export const StarsBackground: React.FC = () => {
  const { step, isLightsOn } = useCelebration();
  const [stars, setStars] = useState<Star[]>([]);
  const [shootingStars, setShootingStars] = useState<ShootingStar[]>([]);
  const [fireflies, setFireflies] = useState<Firefly[]>([]);
  
  // Mouse position for parallax
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate background stars once
  useEffect(() => {
    const starCount = 45; // Reduced by ~40% for visual hierarchy
    const generatedStars: Star[] = Array.from({ length: starCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.7 + 0.3,
      speed: Math.random() * 0.05 + 0.02,
    }));
    setStars(generatedStars);
  }, []);

  // Generate shooting stars at intervals
  useEffect(() => {
    const interval = setInterval(() => {
      // 30% chance to spawn a shooting star
      if (Math.random() > 0.6) {
        const id = Date.now();
        const newStar: ShootingStar = {
          id,
          x: Math.random() * 60 + 20, // start somewhere in the middle
          y: Math.random() * 30, // top part of screen
          angle: 45 + Math.random() * 15,
          length: Math.random() * 80 + 50,
          speed: Math.random() * 4 + 3,
        };
        
        setShootingStars((prev) => [...prev, newStar]);

        // Remove after animation finishes (approx 1.5s)
        setTimeout(() => {
          setShootingStars((prev) => prev.filter((s) => s.id !== id));
        }, 1500);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Generate fireflies when lights are ON
  useEffect(() => {
    if (isLightsOn) {
      const generatedFireflies: Firefly[] = Array.from({ length: 9 }).map((_, i) => ({ // Reduced for less clutter
        id: i,
        x: Math.random() * 95,
        y: Math.random() * 95,
        delay: Math.random() * 5,
        duration: Math.random() * 8 + 12,
      }));
      setFireflies(generatedFireflies);
    } else {
      setFireflies([]);
    }
  }, [isLightsOn]);

  // Track mouse movement for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseMoveEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Calculate normalized offset from center (-0.5 to 0.5)
      const x = (clientX / innerWidth) - 0.5;
      const y = (clientY / innerHeight) - 0.5;
      
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 select-none transition-colors duration-1000"
      style={{
        transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)`,
      }}
    >
      {/* Background Starry Sky */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full transition-opacity duration-1000"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            boxShadow: star.size > 2 ? "0 0 8px rgba(255,255,255,0.8)" : "none",
          }}
        />
      ))}

      {/* Shooting Stars */}
      {shootingStars.map((s) => (
        <div
          key={s.id}
          className="absolute h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.length}px`,
            transform: `rotate(${s.angle}deg)`,
            animation: `shooting-star-run ${s.speed}s linear forwards`,
          }}
        />
      ))}

      {/* Fireflies (Step 1+) */}
      {fireflies.map((ff) => (
        <div
          key={ff.id}
          className="firefly"
          style={{
            left: `${ff.x}%`,
            top: `${ff.y}%`,
            animationDelay: `${ff.delay}s`,
            animationDuration: `${ff.duration}s`,
            opacity: 0,
          }}
        />
      ))}

      <style jsx global>{`
        @keyframes shooting-star-run {
          0% {
            transform: translate(0, 0) rotate(45deg) scaleX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translate(0, 0) rotate(45deg) scaleX(1);
          }
          100% {
            transform: translate(300px, 300px) rotate(45deg) scaleX(0.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};
type MouseMoveEvent = globalThis.MouseEvent;
export default StarsBackground;
