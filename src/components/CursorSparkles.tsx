"use client";

import React, { useEffect, useState } from "react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

export const CursorSparkles: React.FC = () => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    let lastX = 0;
    let lastY = 0;
    const distanceThreshold = 10; // Only spawn if mouse moves this many pixels

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      // Calculate distance moved
      const dx = clientX - lastX;
      const dy = clientY - lastY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > distanceThreshold) {
        lastX = clientX;
        lastY = clientY;

        const newSparkles = Array.from({ length: 1 }).map(() => {
          const id = Math.random() + Date.now();
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.random() * 8; // Slight scatter
          const colors = ["#ff7b90", "#fad8cd", "#ffffff", "#ffb7b2", "#ffdac1", "#e2f0cb"];
          
          return {
            id,
            x: clientX + Math.cos(angle) * radius,
            y: clientY + Math.sin(angle) * radius,
            size: Math.random() * 6 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
          };
        });

        setSparkles((prev) => [...prev, ...newSparkles]);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Clean up sparkles that are finished animating
  useEffect(() => {
    if (sparkles.length === 0) return;

    const interval = setInterval(() => {
      const now = Date.now();
      // Sparkles animate for 0.8s, so remove anything older than 800ms
      setSparkles((prev) => prev.filter((s) => now - (s.id % 1e13) < 800));
    }, 400);

    return () => clearInterval(interval);
  }, [sparkles]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="sparkle-dot absolute rounded-full"
          style={{
            left: s.x,
            top: s.y,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.color,
            boxShadow: `0 0 8px ${s.color}, 0 0 16px ${s.color}`,
          }}
        />
      ))}
    </div>
  );
};

export default CursorSparkles;
