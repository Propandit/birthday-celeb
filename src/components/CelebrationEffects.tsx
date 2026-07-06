"use client";

import React, { useEffect, useRef } from "react";
import { useCelebration } from "@/hooks/useCelebration";
import confetti from "canvas-confetti";

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  size: number;
}

interface Rocket {
  x: number;
  y: number;
  tx: number; // target x
  ty: number; // target y
  vx: number;
  vy: number;
  color: string;
  size: number;
  trail: { x: number; y: number }[];
  isExploded: boolean;
}

export const CelebrationEffects: React.FC = () => {
  const { step, confettiTriggerCount, isWishMade } = useCelebration();
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  
  const particlesRef = useRef<FireworkParticle[]>([]);
  const rocketsRef = useRef<Rocket[]>([]);
  const rocketsAfterWishRef = useRef<number>(0);

  // Reset rocket count when wish state changes
  useEffect(() => {
    if (!isWishMade) {
      rocketsAfterWishRef.current = 0;
    }
  }, [isWishMade]);

  // Trigger standard confetti on request
  useEffect(() => {
    if (confettiTriggerCount === 0) return;

    // Confetti Cannon double-blast
    const duration = 2 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ["#ff7b90", "#ffd6a5", "#fdffb6", "#a0c4ff", "#ffc6ff"],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ["#ff7b90", "#ffd6a5", "#fdffb6", "#a0c4ff", "#ffc6ff"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, [confettiTriggerCount]);

  // Run Canvas Fireworks Loop (Steps 7 & 9)
  useEffect(() => {
    const isFireworksActive = step === 7 || step === 9;
    if (!isFireworksActive) {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      rocketsRef.current = [];
      particlesRef.current = [];
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Color list for fireworks
    const colors = ["#ff7b90", "#fbbf24", "#38bdf8", "#c084fc", "#4ade80", "#ff8c42", "#e879f9"];

    const createExplosion = (x: number, y: number, color: string) => {
      const count = 60 + Math.floor(Math.random() * 40);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.015,
          gravity: 0.08,
          size: Math.random() * 2 + 1.5,
        });
      }
    };

    const spawnRocket = () => {
      const w = canvas.width;
      const h = canvas.height;
      const x = Math.random() * (w - 200) + 100;
      const tx = x + (Math.random() - 0.5) * 150;
      const ty = Math.random() * (h * 0.4) + h * 0.15; // explode in top half
      
      const speed = Math.random() * 3 + 8;
      const angle = Math.atan2(ty - h, tx - x);

      rocketsRef.current.push({
        x,
        y: h,
        tx,
        ty,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 3,
        trail: [],
        isExploded: false,
      });
    };

    let lastRocketTime = 0;

    const updateAndDraw = (timestamp: number) => {
      // Clear with trailing alpha for fade effect
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Periodically spawn rockets
      if (timestamp - lastRocketTime > 1800) { // Occasional bursts
        const shouldSpawn = !isWishMade || rocketsAfterWishRef.current < 5;
        if (shouldSpawn) {
          spawnRocket();
          if (isWishMade) {
            rocketsAfterWishRef.current += 1;
          }
        }
        lastRocketTime = timestamp;
      }

      // Update and Draw Rockets
      rocketsRef.current.forEach((r, idx) => {
        // Add trail
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 5) r.trail.shift();

        // Move
        r.x += r.vx;
        r.y += r.vy;

        // Draw trail
        ctx.beginPath();
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.size;
        ctx.lineJoin = "round";
        if (r.trail.length > 1) {
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let i = 1; i < r.trail.length; i++) {
            ctx.lineTo(r.trail[i].x, r.trail[i].y);
          }
          ctx.stroke();
        }

        // Check if reached destination or going down
        if (r.vy >= 0 || r.y <= r.ty) {
          createExplosion(r.x, r.y, r.color);
          r.isExploded = true;
          // Subtly trigger a confetti sound/visual
          confetti({
            particleCount: 15,
            spread: 40,
            origin: { x: r.x / canvas.width, y: r.y / canvas.height },
            colors: [r.color, "#ffffff"],
          });
        }
      });

      // Remove exploded rockets
      rocketsRef.current = rocketsRef.current.filter((r) => !r.isExploded);

      // Update and Draw Explosion Particles
      particlesRef.current.forEach((p) => {
        p.vx *= 0.98; // friction
        p.vy *= 0.98;
        p.vy += p.gravity; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0; // reset
      });

      // Filter out faded particles
      particlesRef.current = particlesRef.current.filter((p) => p.alpha > 0);

      animationRef.current = requestAnimationFrame(updateAndDraw);
    };

    animationRef.current = requestAnimationFrame(updateAndDraw);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [step]);

  // Only render canvas in fireworks states
  const showCanvas = step === 7 || step === 9;

  return (
    <>
      {showCanvas && (
        <canvas
          ref={canvasRef}
          className="fireworks-canvas select-none"
          style={{ mixBlendMode: "screen" }}
        />
      )}
    </>
  );
};

export default CelebrationEffects;
