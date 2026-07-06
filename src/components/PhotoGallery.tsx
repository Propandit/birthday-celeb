"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCelebration } from "@/hooks/useCelebration";
import { config } from "@/config";
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, Heart, Star, Sparkles, Smile, Coffee, Camera } from "lucide-react";

interface PolaroidPhoto {
  id: number;
  src: string;
  caption: string;
  // Position offsets for desktop scattering (left side or right side)
  side: "left" | "right";
  top: string;
  left?: string;
  right?: string;
  rotate: number;
  icon: React.ReactNode;
  fallbackGradient: string;
}

export const PhotoGallery: React.FC = () => {
  const { step, openGalleryIndex, setOpenGalleryIndex } = useCelebration();
  const showGallery = step >= 4;

  // Selected photo index for fullscreen carousel
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // When opened externally (e.g. Memories button) → update local state
  useEffect(() => {
    setSelectedIndex(openGalleryIndex);
  }, [openGalleryIndex]);

  // When user navigates inside gallery → update context so it stays in sync
  useEffect(() => {
    setOpenGalleryIndex(selectedIndex);
  }, [selectedIndex]);
  
  // Track failed image paths to use fallback cards
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const handleImageError = (id: number) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  // Pre-configured polaroids with scatter coordinates for desktop
  const polaroids: PolaroidPhoto[] = [
    {
      id: 0,
      src: config.photoPaths[0] || "/photos/1.jpg",
      caption: "A golden smile 😊",
      side: "left",
      top: "18%",
      left: "2%",
      rotate: -10,
      icon: <Smile className="w-5 h-5 text-pink-500" />,
      fallbackGradient: "from-pink-400 via-rose-400 to-amber-300",
    },
    {
      id: 1,
      src: config.photoPaths[1] || "/photos/2.jpg",
      caption: "Dream big, always ✨",
      side: "left",
      top: "40%",
      left: "3.5%",
      rotate: 7,
      icon: <Star className="w-5 h-5 text-amber-400" />,
      fallbackGradient: "from-purple-400 via-pink-400 to-red-300",
    },
    {
      id: 2,
      src: config.photoPaths[2] || "/photos/3.jpg",
      caption: "Cherishing every day 💖",
      side: "left",
      top: "65%",
      left: "1.5%",
      rotate: -5,
      icon: <Heart className="w-5 h-5 text-red-500" />,
      fallbackGradient: "from-indigo-400 via-purple-400 to-pink-300",
    },
    {
      id: 3,
      src: config.photoPaths[3] || "/photos/4.jpg",
      caption: "Candid laughters 📸",
      side: "right",
      top: "18%",
      right: "2%",
      rotate: 8,
      icon: <Camera className="w-5 h-5 text-blue-500" />,
      fallbackGradient: "from-teal-300 via-cyan-400 to-indigo-400",
    },
    {
      id: 4,
      src: config.photoPaths[4] || "/photos/5.jpg",
      caption: "Warm coffee talks ☕",
      side: "right",
      top: "42%",
      right: "3.5%",
      rotate: -8,
      icon: <Coffee className="w-5 h-5 text-amber-700" />,
      fallbackGradient: "from-amber-300 via-orange-400 to-red-400",
    },
    {
      id: 5,
      src: config.photoPaths[5] || "/photos/6.jpg",
      caption: "Chasing sunsets 🌅",
      side: "right",
      top: "66%",
      right: "1.5%",
      rotate: 5,
      icon: <Sparkles className="w-5 h-5 text-yellow-500" />,
      fallbackGradient: "from-violet-400 via-fuchsia-400 to-pink-400",
    },
  ];

  // Optional: support up to 12 pictures by mapping another 6 if screen is large or inside the carousel
  const allCarouselPhotos = [
    ...polaroids,
    {
      id: 6,
      src: config.photoPaths[6] || "/photos/7.jpg",
      caption: "Making memories 🌟",
      side: "left" as const,
      top: "70%",
      left: "1%",
      rotate: 4,
      icon: <Sparkles className="w-5 h-5 text-teal-400" />,
      fallbackGradient: "from-emerald-400 to-cyan-500",
    },
    {
      id: 7,
      src: config.photoPaths[7] || "/photos/8.jpg",
      caption: "Pure joy 🦄",
      side: "right" as const,
      top: "70%",
      right: "1%",
      rotate: -4,
      icon: <Smile className="w-5 h-5 text-indigo-400" />,
      fallbackGradient: "from-fuchsia-400 to-violet-500",
    },
    {
      id: 8,
      src: config.photoPaths[8] || "/photos/9.jpg",
      caption: "Adventure time 🚀",
      side: "left" as const,
      top: "30%",
      left: "1%",
      rotate: 15,
      icon: <Star className="w-5 h-5 text-yellow-400" />,
      fallbackGradient: "from-rose-400 to-orange-400",
    },
    {
      id: 9,
      src: config.photoPaths[9] || "/photos/10.jpg",
      caption: "Cozy vibes 🧸",
      side: "right" as const,
      top: "30%",
      right: "1%",
      rotate: -15,
      icon: <Heart className="w-5 h-5 text-red-400" />,
      fallbackGradient: "from-blue-400 to-indigo-500",
    },
    {
      id: 10,
      src: config.photoPaths[10] || "/photos/11.jpg",
      caption: "Silly faces 🤪",
      side: "left" as const,
      top: "50%",
      left: "15%",
      rotate: -5,
      icon: <Smile className="w-5 h-5 text-orange-400" />,
      fallbackGradient: "from-pink-400 to-purple-500",
    },
    {
      id: 11,
      src: config.photoPaths[11] || "/photos/12.jpg",
      caption: "Simply blessed 🙏",
      side: "right" as const,
      top: "50%",
      right: "15%",
      rotate: 5,
      icon: <Star className="w-5 h-5 text-yellow-500" />,
      fallbackGradient: "from-yellow-400 to-green-400",
    },
  ];

  // Limit background photos to 6 so screen isn't too cluttered, carousel supports all 12.
  const displayPolaroids = polaroids;

  // Keyboard navigation for fullscreen carousel
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev !== null ? (prev === 0 ? allCarouselPhotos.length - 1 : prev - 1) : null));
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev !== null ? (prev === allCarouselPhotos.length - 1 ? 0 : prev + 1) : null));
      } else if (e.key === "Escape") {
        setSelectedIndex(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, allCarouselPhotos.length]);

  return (
    <>
      <AnimatePresence>
        {showGallery && (
          <div key="gallery-container" className="absolute inset-0 w-full h-full pointer-events-auto z-10">
            {/* Desktop: Scattered polaroids */}
            <div className="hidden md:block absolute inset-0 w-full h-full">
              {displayPolaroids.map((photo, idx) => {
                const isFailed = failedImages[photo.id];
                
                return (
                  <motion.div
                    key={photo.id}
                    initial={{ y: 200, opacity: 0 }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      transition: {
                        type: "spring",
                        stiffness: 60,
                        damping: 10,
                        delay: idx * 0.25,
                      },
                    }}
                    whileHover={{
                      scale: 1.08,
                      zIndex: 30,
                      y: -10,
                      boxShadow: "0 25px 45px rgba(0, 0, 0, 0.4)",
                      transform: "perspective(600px) rotateY(0deg) rotateZ(0deg)",
                    }}
                    onClick={() => setSelectedIndex(idx)}
                    className="absolute cursor-pointer p-3 pb-6 bg-white shadow-2xl rounded-sm w-[155px] border border-slate-100 flex flex-col gap-3 group select-none transition-all duration-300"
                    style={{
                      top: photo.top,
                      left: photo.left,
                      right: photo.right,
                      transform: `perspective(600px) rotateY(${photo.side === "left" ? 18 : -18}deg) rotateZ(${photo.rotate}deg)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* Image Area */}
                    <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden rounded-xs">
                      {isFailed ? (
                        <div className={`w-full h-full bg-gradient-to-br ${photo.fallbackGradient} flex flex-col items-center justify-center p-3 text-center text-white`}>
                          {photo.icon}
                          <span className="font-fredoka text-[11px] font-semibold mt-2 leading-tight">
                            Memory Card #{photo.id + 1}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          className="w-full h-full object-cover"
                          onError={() => handleImageError(photo.id)}
                        />
                      )}
                      
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ImageIcon className="w-6 h-6 text-white drop-shadow-md" />
                      </div>
                    </div>

                    {/* Polaroid Caption */}
                    <div className="flex flex-col items-center text-center justify-center min-h-[30px]">
                      <span className="font-signika text-slate-800 text-xs font-semibold tracking-wide leading-tight">
                        {photo.caption}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile: Horizontal scrollable strip */}
            <div className={`md:hidden absolute bottom-[180px] left-0 w-full overflow-x-auto overflow-y-visible px-6 pb-4 gap-4 scrollbar-none z-10 ${step >= 5 ? "hidden" : "flex"}`}>
              {displayPolaroids.map((photo, idx) => {
                const isFailed = failedImages[photo.id];
                
                return (
                  <motion.div
                    key={`mob-${photo.id}`}
                    initial={{ scale: 0.8, opacity: 0, x: 50 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                      x: 0,
                      transition: {
                        type: "spring",
                        stiffness: 80,
                        damping: 12,
                        delay: idx * 0.15,
                      },
                    }}
                    onClick={() => setSelectedIndex(idx)}
                    className="flex-shrink-0 cursor-pointer p-2.5 pb-4 bg-white shadow-xl rounded-sm w-[130px] border border-slate-100 flex flex-col gap-2 rotate-2"
                    style={{
                      transform: `rotate(${(idx % 2 === 0 ? 1 : -1) * 3}deg)`,
                    }}
                  >
                    <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden rounded-xs">
                      {isFailed ? (
                        <div className={`w-full h-full bg-gradient-to-br ${photo.fallbackGradient} flex flex-col items-center justify-center p-2 text-center text-white`}>
                          {photo.icon}
                          <span className="font-fredoka text-[9px] font-semibold mt-1">
                            Card #{photo.id + 1}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          className="w-full h-full object-cover"
                          onError={() => handleImageError(photo.id)}
                        />
                      )}
                    </div>
                    <div className="flex items-center justify-center text-center">
                      <span className="font-signika text-slate-800 text-[10px] font-semibold leading-tight">
                        {photo.caption}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Lightbox / Fullscreen Carousel */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 select-none pointer-events-auto"
          >
            {/* Background close overlay */}
            <div className="absolute inset-0" onClick={() => setSelectedIndex(null)} />

            {/* Top Close Button */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 active:scale-95 text-white p-3 rounded-full transition-all border border-white/15 z-55 cursor-pointer"
              aria-label="Close gallery"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={() =>
                setSelectedIndex((prev) =>
                  prev !== null
                    ? prev === 0
                      ? allCarouselPhotos.length - 1
                      : prev - 1
                    : null
                )
              }
              className="absolute left-4 bg-white/5 hover:bg-white/15 text-white p-3 rounded-full border border-white/10 z-55 cursor-pointer active:scale-95"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={() =>
                setSelectedIndex((prev) =>
                  prev !== null
                    ? prev === allCarouselPhotos.length - 1
                      ? 0
                      : prev + 1
                    : null
                )
              }
              className="absolute right-4 bg-white/5 hover:bg-white/15 text-white p-3 rounded-full border border-white/10 z-55 cursor-pointer active:scale-95"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Active Polaroid Display */}
            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="relative p-4 pb-8 bg-white border border-slate-100 shadow-2xl rounded-sm w-[90%] max-w-[400px] flex flex-col gap-4 z-51 rotate-1"
            >
              {/* Photo Area */}
              <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden rounded-xs shadow-inner">
                {failedImages[allCarouselPhotos[selectedIndex].id] ? (
                  <div className={`w-full h-full bg-gradient-to-br ${allCarouselPhotos[selectedIndex].fallbackGradient} flex flex-col items-center justify-center p-6 text-center text-white`}>
                    {allCarouselPhotos[selectedIndex].icon}
                    <h3 className="font-fredoka text-lg font-bold mt-4 leading-snug">
                      {allCarouselPhotos[selectedIndex].caption}
                    </h3>
                    <p className="font-nunito text-xs text-white/80 mt-2 max-w-[200px]">
                      A placeholder for memory card #{allCarouselPhotos[selectedIndex].id + 1}. Replace with a JPG image in /photos/ folder!
                    </p>
                  </div>
                ) : (
                  <img
                    src={allCarouselPhotos[selectedIndex].src}
                    alt={allCarouselPhotos[selectedIndex].caption}
                    className="w-full h-full object-cover"
                    onError={() => handleImageError(allCarouselPhotos[selectedIndex].id)}
                  />
                )}
              </div>

              {/* Caption */}
              <div className="flex flex-col items-center justify-center text-center">
                <span className="font-signika text-slate-800 text-base font-bold tracking-wide">
                  {allCarouselPhotos[selectedIndex].caption}
                </span>
                <span className="font-nunito text-slate-400 text-xs mt-1">
                  Photo {selectedIndex + 1} of {allCarouselPhotos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PhotoGallery;
