"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { config } from "@/config";

interface CelebrationContextType {
  step: number;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  isLightsOn: boolean;
  setIsLightsOn: (on: boolean) => void;
  isPlayingMusic: boolean;
  setIsPlayingMusic: (play: boolean) => void;
  musicVolume: number;
  setMusicVolume: (volume: number) => void;
  isRainbowMode: boolean;
  setIsRainbowMode: (active: boolean) => void;
  score: number;
  setScore: (score: number) => void;
  isGameActive: boolean;
  setIsGameActive: (active: boolean) => void;
  isGiftOpened: boolean;
  setIsGiftOpened: (open: boolean) => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  triggerConfetti: () => void;
  confettiTriggerCount: number;
  isWishMade: boolean;
  setIsWishMade: (made: boolean) => void;
  makeWish: () => void;
  isMobile: boolean;
  openGalleryIndex: number | null;
  setOpenGalleryIndex: (idx: number | null) => void;
}

const playBlowSound = () => {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const bufferSize = ctx.sampleRate * 0.4; // 0.4 seconds
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      // White noise fading out
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize) * 0.15;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 1200; // highpass filter to mimic a blow
    
    noise.connect(filter);
    filter.connect(ctx.destination);
    noise.start();
  } catch (e) {
    console.warn("Failed to play synthesized blow sound", e);
  }
};

const CelebrationContext = createContext<CelebrationContextType | undefined>(undefined);

export const CelebrationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [step, setStepState] = useState<number>(0);
  const [isLightsOn, setIsLightsOn] = useState<boolean>(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [musicVolume, setMusicVolumeState] = useState<number>(0.5);
  const [isRainbowMode, setIsRainbowMode] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isGameActive, setIsGameActive] = useState<boolean>(false);
  const [isGiftOpened, setIsGiftOpened] = useState<boolean>(false);
  const [confettiTriggerCount, setConfettiTriggerCount] = useState<number>(0);
  const [isWishMade, setIsWishMade] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [openGalleryIndex, setOpenGalleryIndex] = useState<number | null>(null);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Detect mobile
  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => {
        setIsMobile(window.innerWidth < 768);
      };
      handleResize();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  // Initialize HTML5 Audio Client-Side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const audio = new Audio(config.musicPath);
      audio.loop = true;
      audio.volume = musicVolume;
      audioRef.current = audio;
    }
    
    // Cleanup on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Handle Play/Pause
  useEffect(() => {
    if (!audioRef.current) return;
    
    if (isPlayingMusic) {
      audioRef.current.play().catch((err) => {
        console.warn("Autoplay blocked by browser. Music will play upon user interaction.", err);
        setIsPlayingMusic(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlayingMusic]);

  // Handle Volume Changes (with a smooth fade if needed, but standard is fine)
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = musicVolume;
    }
  }, [musicVolume]);

  const triggerConfetti = () => {
    setConfettiTriggerCount((prev) => prev + 1);
  };

  const setStep = (newStep: number) => {
    // Stage Transitions Side-Effects
    if (newStep >= 1) {
      setIsLightsOn(true);
    }
    if (newStep >= 2) {
      setIsPlayingMusic(true);
    }
    if (newStep === 7 || newStep === 9) {
      // Confetti burst automatically on wish step & grand finale
      triggerConfetti();
    }
    setStepState(newStep);
  };

  const nextStep = () => {
    if (step < 9) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const setMusicVolume = (vol: number) => {
    const safeVol = Math.max(0, Math.min(1, vol));
    setMusicVolumeState(safeVol);
  };

  const makeWish = () => {
    setIsWishMade(true);
    playBlowSound();

    // Temporarily lower volume to 15%
    const currentVol = musicVolume;
    if (audioRef.current) {
      audioRef.current.volume = currentVol * 0.15;
    }

    // Restore volume after 2 seconds
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.volume = currentVol;
      }
    }, 2000);

    // After 1 second: Confetti and Fireworks
    setTimeout(() => {
      triggerConfetti();
    }, 1000);
  };

  // Easter Egg: Konami Code detector
  useEffect(() => {
    let keysPressed: string[] = [];
    const targetCode = config.easterEggCode.split(",");

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      keysPressed.push(key);
      
      // Keep keys length matching target
      if (keysPressed.length > targetCode.length) {
        keysPressed.shift();
      }

      if (keysPressed.join(",") === config.easterEggCode) {
        setIsRainbowMode(true);
        triggerConfetti();
        // Play success tone or alert user
        alert("🌈 RAINBOW EASTER EGG INITIATED! Let's Party!");
        keysPressed = []; // Reset
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <CelebrationContext.Provider
      value={{
        step,
        setStep,
        nextStep,
        prevStep,
        isLightsOn,
        setIsLightsOn,
        isPlayingMusic,
        setIsPlayingMusic,
        musicVolume,
        setMusicVolume,
        isRainbowMode,
        setIsRainbowMode,
        score,
        setScore,
        isGameActive,
        setIsGameActive,
        isGiftOpened,
        setIsGiftOpened,
        audioRef,
        triggerConfetti,
        confettiTriggerCount,
        isWishMade,
        setIsWishMade,
        makeWish,
        isMobile,
        openGalleryIndex,
        setOpenGalleryIndex,
      }}
    >
      {children}
    </CelebrationContext.Provider>
  );
};

export const useCelebration = () => {
  const context = useContext(CelebrationContext);
  if (!context) {
    throw new Error("useCelebration must be used within a CelebrationProvider");
  }
  return context;
};
