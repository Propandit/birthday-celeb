"use client";

import React from "react";
import { useCelebration } from "@/hooks/useCelebration";

interface Bulb {
  id: number;
  color: string;
  glowColor: string;
  wireHeight: number; // Height of wire in px
  leftPercent: number; // Left position in %
}

export const FairyLights: React.FC = () => {
  const { step, isLightsOn } = useCelebration();

  // Colors of fairy bulbs
  const bulbColors: { color: string; glowColor: string }[] = [
    { color: "#ffd56b", glowColor: "rgba(255, 213, 107, 0.8)" }, // Yellow
    { color: "#4cc9f0", glowColor: "rgba(76, 201, 240, 0.8)" },  // Blue
    { color: "#f72585", glowColor: "rgba(247, 37, 133, 0.8)" },  // Pink/Red
    { color: "#4ad66d", glowColor: "rgba(74, 214, 109, 0.8)" },  // Green
    { color: "#ff8c42", glowColor: "rgba(255, 140, 66, 0.8)" },  // Orange
    { color: "#b5179e", glowColor: "rgba(181, 23, 158, 0.8)" },  // Purple
    { color: "#7209b7", glowColor: "rgba(114, 9, 183, 0.8)" },   // Violet
  ];

  // Generate 16 lights across the top of the screen
  const bulbs: Bulb[] = Array.from({ length: 16 }).map((_, i) => {
    const colorInfo = bulbColors[i % bulbColors.length];
    return {
      id: i,
      color: colorInfo.color,
      glowColor: colorInfo.glowColor,
      // Stagger wire heights for organic wave look
      wireHeight: 30 + Math.sin(i * 1.5) * 20 + (i % 2 === 0 ? 10 : 0),
      leftPercent: (i + 1) * (100 / 17), // evenly distributed
    };
  });

  return (
    <div className="absolute top-0 left-0 w-full h-[150px] overflow-visible pointer-events-none z-20 select-none">
      {bulbs.map((bulb, idx) => {
        // Individual light state
        const delay = idx * 0.15; // wave stagger delay
        const isOn = isLightsOn;
        const isMusicBeating = step >= 2;

        return (
          <div
            key={bulb.id}
            className="absolute top-0 flex flex-col items-center"
            style={{
              left: `${bulb.leftPercent}%`,
              transformOrigin: "top center",
              animationName: "sway",
              animationDuration: "6s",
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
              animationDirection: "alternate",
              animationDelay: `${idx * 0.2}s`,
            }}
          >
            {/* Hanging Wire */}
            <div
              className="w-[1.5px] bg-[#1a1a24] shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
              style={{ height: `${bulb.wireHeight}px` }}
            />

            {/* Socket */}
            <div className="w-[10px] h-[6px] bg-[#2a2a35] rounded-t-sm" />

            {/* Lightbulb Bulb */}
            <div
              className="w-[14px] h-[20px] rounded-full transition-all duration-1000 relative"
              style={{
                backgroundColor: isOn ? bulb.color : "#4b4b5c",
                boxShadow: isOn
                  ? `0 0 15px ${bulb.glowColor}, 0 0 30px ${bulb.glowColor}, inset 0 2px 4px rgba(255,255,255,0.6)`
                  : "inset 0 1px 2px rgba(0,0,0,0.4)",
                animationName: isOn
                  ? isMusicBeating
                    ? "flicker, pulse-beat"
                    : "flicker"
                  : "none",
                animationDuration: isOn
                  ? isMusicBeating
                    ? "2.5s, 1.5s"
                    : "3s"
                  : "0s",
                animationTimingFunction: "ease-in-out",
                animationIterationCount: "infinite",
                animationDirection: "alternate",
                animationDelay: isOn
                  ? isMusicBeating
                    ? `${delay}s, ${idx * 0.1}s`
                    : `${delay}s`
                  : "0s",
                color: bulb.color,
              }}
            >
              {/* Internal Filament glow effect */}
              {isOn && (
                <div
                  className="absolute inset-[3px] bg-white rounded-full opacity-70 blur-[1px]"
                  style={{ mixBlendMode: "overlay" }}
                />
              )}
            </div>
          </div>
        );
      })}

      <style jsx global>{`
        @keyframes pulse-beat {
          0% {
            transform: scale(1);
            filter: brightness(1);
          }
          100% {
            transform: scale(1.12);
            filter: brightness(1.25);
          }
        }
      `}</style>
    </div>
  );
};

export default FairyLights;
