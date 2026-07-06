"use client";

import React, { useState, useEffect } from "react";
import { useCelebration } from "@/hooks/useCelebration";
import { Volume2, VolumeX, Play, Pause, RotateCcw, Music, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FloatingNote {
  id: number;
  symbol: string;
  left: number;
  delay: number;
}

export const AudioController: React.FC = () => {
  const {
    step,
    isPlayingMusic,
    setIsPlayingMusic,
    musicVolume,
    setMusicVolume,
    audioRef,
  } = useCelebration();

  const showController = step >= 2;
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(0.5);
  const [floatingNotes, setFloatingNotes] = useState<FloatingNote[]>([]);

  // Panel stays collapsed by default — user opens it manually

  // Spawn floating music notes when playing
  useEffect(() => {
    if (!isPlayingMusic || !showController) {
      setFloatingNotes([]);
      return;
    }

    const symbols = ["♩", "♪", "♫", "♬", "♭", "♮"];
    const interval = setInterval(() => {
      const id = Date.now() + Math.random();
      const newNote: FloatingNote = {
        id,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        left: Math.random() * 40 + 30, // center around visualizer
        delay: Math.random() * 0.5,
      };

      setFloatingNotes((prev) => [...prev, newNote]);

      // Remove after 6s (length of float-note animation)
      setTimeout(() => {
        setFloatingNotes((prev) => prev.filter((n) => n.id !== id));
      }, 6000);
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlayingMusic, showController]);

  const togglePlay = () => {
    setIsPlayingMusic(!isPlayingMusic);
  };

  const toggleMute = () => {
    if (isMuted) {
      setMusicVolume(prevVolume);
      setIsMuted(false);
    } else {
      setPrevVolume(musicVolume);
      setMusicVolume(0);
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setMusicVolume(vol);
    if (vol > 0) {
      setIsMuted(false);
    } else {
      setIsMuted(true);
    }
  };

  const restartMusic = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      if (!isPlayingMusic) {
        setIsPlayingMusic(true);
      }
    }
  };

  return (
    <AnimatePresence>
      {showController && (
        <motion.div
          key="audio-deck"
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 30 }}
          transition={{ type: "spring", stiffness: 80, damping: 12 }}
          className="fixed bottom-4 right-4 z-45 flex flex-col items-end pointer-events-auto"
        >
          {/* Rise Up Floating Music Notes */}
          <div className="absolute bottom-[55px] right-[15px] w-[80px] h-[120px] pointer-events-none overflow-visible">
            {floatingNotes.map((note) => (
              <span
                key={note.id}
                className="absolute text-pink-400/80 font-bold float-note-elem select-none text-sm"
                style={{
                  left: `${note.left}%`,
                  animationDelay: `${note.delay}s`,
                }}
              >
                {note.symbol}
              </span>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {!isExpanded ? (
              /* Collapsed view: simple circular button */
              <motion.button
                key="audio-collapsed"
                onClick={() => setIsExpanded(true)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 flex items-center justify-center rounded-full bg-slate-950/80 hover:bg-slate-900/90 backdrop-blur-md border border-white/10 text-white shadow-xl cursor-pointer"
                title="Expand music player"
                aria-label="Expand music player"
              >
                <Music className={`w-5 h-5 text-pink-400 ${isPlayingMusic ? "animate-pulse" : ""}`} />
              </motion.button>
            ) : (
              /* Expanded view: full controls card */
              <motion.div
                key="audio-expanded"
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: 20 }}
                transition={{ duration: 0.2 }}
                className="glass-panel-dark border border-white/10 rounded-2xl p-3 flex items-center gap-3 w-[260px] sm:w-[280px] shadow-2xl relative"
              >
                {/* Collapse Button */}
                <button
                  onClick={() => setIsExpanded(false)}
                  className="absolute -top-1.5 -left-1.5 w-5 h-5 flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 text-white/80 border border-white/10 cursor-pointer active:scale-90 transition-all z-10"
                  title="Collapse player"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                
                {/* Play/Pause Button */}
                <button
                  onClick={togglePlay}
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-pink-500 hover:bg-pink-600 text-white shadow-md active:scale-95 transition-all cursor-pointer"
                  aria-label={isPlayingMusic ? "Pause music" : "Play music"}
                >
                  {isPlayingMusic ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                </button>

                {/* Restart Button */}
                <button
                  onClick={restartMusic}
                  className="w-7 h-7 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5 active:scale-95 transition-all cursor-pointer"
                  title="Restart Music"
                  aria-label="Restart music"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                {/* Music track details */}
                <div className="flex-1 flex flex-col min-w-0">
                  <span className="font-fredoka text-[10px] font-bold text-white/90 truncate tracking-wide flex items-center gap-1">
                    <Music className="w-3 h-3 text-pink-400" />
                    Happy Birthday Mix
                  </span>
                  
                  {/* Volume Slider and Mute */}
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <button
                      onClick={toggleMute}
                      className="text-white/60 hover:text-white transition-colors cursor-pointer"
                      aria-label={isMuted ? "Unmute music" : "Mute music"}
                    >
                      {isMuted || musicVolume === 0 ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                    
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={musicVolume}
                      onChange={handleVolumeChange}
                      className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-pink-500 focus:outline-none"
                      aria-label="Volume slider"
                    />
                  </div>
                </div>

                {/* Sub-Equalizer Bars */}
                <div
                  className={`h-4 flex items-end text-pink-400 opacity-80`}
                  style={{ minWidth: "18px" }}
                >
                  {isPlayingMusic ? (
                    <>
                      <span className="eq-bar" />
                      <span className="eq-bar" />
                      <span className="eq-bar" />
                      <span className="eq-bar" />
                    </>
                  ) : (
                    <>
                      <span className="w-[3px] h-[3px] bg-pink-400/40 mx-[0.5px] rounded-xs" />
                      <span className="w-[3px] h-[3px] bg-pink-400/40 mx-[0.5px] rounded-xs" />
                      <span className="w-[3px] h-[3px] bg-pink-400/40 mx-[0.5px] rounded-xs" />
                      <span className="w-[3px] h-[3px] bg-pink-400/40 mx-[0.5px] rounded-xs" />
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <style jsx>{`
            .eq-bar {
              display: inline-block;
              width: 3px;
              height: 100%;
              background-color: #ff7b90;
              margin: 0 0.5px;
              border-radius: 1px;
              animation: eq-bounce 0.8s ease-in-out infinite alternate;
              transform-origin: bottom;
            }
            .eq-bar:nth-child(2) { animation-duration: 0.5s; animation-delay: 0.1s; }
            .eq-bar:nth-child(3) { animation-duration: 0.9s; animation-delay: 0.2s; }
            .eq-bar:nth-child(4) { animation-duration: 0.6s; animation-delay: 0.15s; }

            @keyframes eq-bounce {
              0% { transform: scaleY(0.2); }
              100% { transform: scaleY(1.0); }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AudioController;
