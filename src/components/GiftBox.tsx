"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCelebration } from "@/hooks/useCelebration";
import { Gift, X, Sparkles } from "lucide-react";

export const GiftBox: React.FC = () => {
  const { step, isGiftOpened, setIsGiftOpened, triggerConfetti } = useCelebration();
  const [modalOpen, setModalOpen] = useState(false);

  // Show gift box once the cake is brought (Step 5+)
  const showGift = step >= 5;

  const handleOpenGift = () => {
    setModalOpen(true);
    if (!isGiftOpened) {
      setIsGiftOpened(true);
      triggerConfetti();
    }
  };

  return (
    <>
      <AnimatePresence>
        {showGift && (
          <motion.div
            key="gift-box-trigger"
            initial={{ scale: 0, opacity: 0, x: -50 }}
            animate={{
              scale: 1,
              opacity: 1,
              x: 0,
              transition: { type: "spring", stiffness: 80, damping: 12, delay: 1.5 }
            }}
            exit={{ scale: 0, opacity: 0, x: -50 }}
            className="fixed bottom-4 left-4 md:bottom-6 md:left-6 z-40 pointer-events-auto"
          >
            <motion.button
              onClick={handleOpenGift}
              whileHover={{ scale: 1.15, rotate: 8 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                y: {
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeInOut",
                }
              }}
              className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-tr from-pink-500 to-rose-400 border border-white/20 rounded-2xl flex items-center justify-center text-white shadow-xl cursor-pointer hover:shadow-rose-500/20 hover:shadow-2xl relative"
              aria-label="Open secret gift"
            >
              <Gift className="w-6 h-6" />
              
              {/* Pulsing indicator dot */}
              {!isGiftOpened && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 border-2 border-pink-500 rounded-full animate-ping" />
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Surprise Gift Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center z-50 p-4 select-none">
            <div className="absolute inset-0" onClick={() => setModalOpen(false)} />
            
            <motion.div
              key="gift-box-modal"
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="glass-panel-dark border border-white/10 p-6 md:p-8 rounded-3xl w-full max-w-[380px] text-center flex flex-col items-center gap-5 relative z-51 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white cursor-pointer active:scale-95 transition-all"
                aria-label="Close surprise"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Gift Icon Animation */}
              <div className="w-16 h-16 bg-pink-500/20 rounded-full flex items-center justify-center text-pink-400 relative">
                <Gift className="w-8 h-8 animate-bounce" />
                <Sparkles className="absolute top-0 right-0 w-4 h-4 text-yellow-300 animate-pulse" />
              </div>

              {/* Secret Message content */}
              <div>
                <h3 className="font-fredoka text-xl text-yellow-300 font-bold tracking-wide">
                  You opened a surprise! 🎁
                </h3>
                <div className="mt-4 border-2 border-dashed border-pink-500/40 bg-pink-500/5 p-4 rounded-xl relative">
                  <p className="font-signika text-slate-100 text-sm italic leading-relaxed">
                    "This coupon entitles you to one infinite supply of laughter, good health, and dreams coming true. Valid forever, redeemable anytime!"
                  </p>
                  <span className="block mt-3 text-[10px] uppercase tracking-widest text-pink-400 font-bold">
                    Official Birthday Gift Card
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GiftBox;
