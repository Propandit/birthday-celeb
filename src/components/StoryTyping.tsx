"use client";

import React, { useState, useEffect, useRef } from "react";
import { useCelebration } from "@/hooks/useCelebration";
import { config } from "@/config";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronRight } from "lucide-react";

interface FloatingHeart {
  id: number;
  x: number;
  scale: number;
  delay: number;
  duration: number;
}

export const StoryTyping: React.FC = () => {
  const { step, setStep, triggerConfetti } = useCelebration();
  const showStory = step === 8;

  const [currentMsgIdx, setCurrentMsgIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  const messages = [
    "Today is...",
    "just like any other day...",
    "but today is special,",
    "because it's **your day**.",
    "Another year has passed, and here you are...",
    "a little older, and still one of the most amazing people I've ever known.",
    "Before anything else...",
    "**I'm really sorry for wishing you late.**",
    "I know I make you wait, reply late, and honestly... irritate you more than anyone else.",
    "But that never meant you were unimportant to me.",
    "The truth is... **I respect you a lot.**",
    "I genuinely care about you.",
    "Life changes, people get busy...",
    "and maybe we don't talk as much anymore.",
    "But that doesn't change one thing...",
    "You'll always have a special place in my heart.",
    "Thank you... for your patience, your kindness, and for being part of my life.",
    "I'm grateful for you.",
    "I hope every dream you've been silently working for comes true.",
    "May your days be filled with peace, happiness, and endless reasons to smile.",
    "Whenever life gets difficult, remember...",
    "you're stronger than you think.",
    "**Aur haan... itna bhi mat roya kar, pagl... ❣️**",
    "Your smile suits you far more than your tears.",
    "May God always protect you, guide you, and bless you with everything you truly deserve.",
    "Once again... I'm sorry for the late wish.",
    "But my prayers for you are never late.",
    "**Happy Birthday, Tanu. ❤️**",
    "Stay happy, stay blessed...",
    "because the world looks a little brighter when you smile."
  ];

  const charIdxRef = useRef(0);

  // Typewriting effect
  useEffect(() => {
    if (!showStory) return;

    const message = messages[currentMsgIdx];
    if (!message) {
      // Completed all stories -> transition to GRAND FINALE!
      setStep(9);
      return;
    }

    charIdxRef.current = 0;
    setTypedText("");
    setIsTyping(true);

    // Type out character by character
    const timer = setInterval(() => {
      if (charIdxRef.current < message.length) {
        // Slice-based update prevents garbled text from React StrictMode double-run
        setTypedText(message.slice(0, charIdxRef.current + 1));
        charIdxRef.current++;

        // Occasionally spawn a floating heart while typing
        if (Math.random() > 0.8) {
          spawnHeart();
        }
      } else {
        clearInterval(timer);
        setIsTyping(false);

        // Wait and proceed to next message
        const waitTimer = setTimeout(() => {
          advanceMessage();
        }, 2000); // Wait between messages

        return () => clearTimeout(waitTimer);
      }
    }, 30); // Typing speed

    return () => clearInterval(timer);
  }, [showStory, currentMsgIdx]);

  // Generate floating hearts during step 8
  useEffect(() => {
    if (!showStory) {
      setHearts([]);
      return;
    }

    // Periodically spawn ambient hearts
    const interval = setInterval(() => {
      spawnHeart();
    }, 1200);

    return () => clearInterval(interval);
  }, [showStory]);

  const spawnHeart = () => {
    const id = Date.now() + Math.random();
    const newHeart: FloatingHeart = {
      id,
      x: Math.random() * 80 + 10, // left percentage 10% to 90%
      scale: Math.random() * 0.6 + 0.4,
      delay: Math.random() * 0.2,
      duration: Math.random() * 4 + 4, // float speed
    };

    setHearts((prev) => [...prev, newHeart]);

    // Clean up heart
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 8000);
  };

  const advanceMessage = () => {
    if (currentMsgIdx < messages.length - 1) {
      setCurrentMsgIdx((prev) => prev + 1);
    } else {
      // Finish and trigger Grand Finale
      triggerConfetti();
      setStep(9);
    }
  };

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <span key={idx} className="font-bold text-pink-300">
            {part.slice(2, -2)}
          </span>
        );
      }
      return part;
    });
  };

  const skipMessage = () => {
    advanceMessage();
  };

  return (
    <AnimatePresence>
      {showStory && (
        <div key="story-typing-wrapper" className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 pointer-events-auto z-30 select-none px-6">
          {/* Spotlight Glow Background */}
          <div className="absolute w-[300px] h-[300px] rounded-full bg-pink-500/10 blur-[80px] pointer-events-none top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />

          {/* Floating Hearts Container */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {hearts.map((h) => (
              <span
                key={h.id}
                className="absolute text-pink-500/20 fill-pink-500/10 animate-float-heart"
                style={{
                  left: `${h.x}%`,
                  bottom: "-5%",
                  transform: `scale(${h.scale})`,
                  animationDelay: `${h.delay}s`,
                  animationDuration: `${h.duration}s`,
                }}
              >
                <Heart className="w-8 h-8" />
              </span>
            ))}
          </div>

          {/* Typewriter message box */}
          <div className="w-full max-w-[600px] text-center flex flex-col items-center justify-center gap-6 relative min-h-[160px] md:min-h-[220px]">
            {/* Pulsing Heart Icon */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.2,
                ease: "easeInOut",
              }}
              className="text-pink-500 flex items-center justify-center"
            >
              <Heart className="w-8 h-8 fill-pink-500 drop-shadow-[0_0_10px_rgba(236,72,153,0.6)]" />
            </motion.div>

            {/* Handwritten Typewriter Text */}
            <p className="font-signika text-xl md:text-3xl text-pink-100 font-medium leading-relaxed max-w-[90%] md:max-w-full drop-shadow-md whitespace-pre-line">
              {renderFormattedText(typedText)}
              <span className="animate-blink font-light text-pink-400">|</span>
            </p>

            {/* Subtle Progress Dots */}
            <div className="flex gap-2 mt-4">
              {messages.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentMsgIdx
                      ? "bg-pink-500 scale-125 shadow-[0_0_6px_#ff7b90]"
                      : "bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Skip Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            whileHover={{ opacity: 1, scale: 1.05 }}
            onClick={skipMessage}
            className="absolute bottom-16 border border-white/10 glass-button text-white font-fredoka text-xs px-4 py-2 rounded-full flex items-center gap-1.5 cursor-pointer"
          >
            Skip message
            <ChevronRight className="w-3.5 h-3.5" />
          </motion.button>

          <style jsx global>{`
            @keyframes blink {
              0%, 100% { opacity: 1; }
              50% { opacity: 0; }
            }
            .animate-blink {
              animation: blink 0.8s infinite;
            }

            @keyframes float-heart {
              0% {
                transform: translateY(0) rotate(0deg) scale(0.5);
                opacity: 0;
              }
              10% {
                opacity: 0.4;
              }
              90% {
                opacity: 0.4;
              }
              100% {
                transform: translateY(-110vh) rotate(45deg) scale(1.2);
                opacity: 0;
              }
            }
            .animate-float-heart {
              animation: float-heart 6s linear infinite;
            }
          `}</style>
        </div>
      )}
    </AnimatePresence>
  );
};

export default StoryTyping;
