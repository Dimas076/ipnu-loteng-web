"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GallerySlideshowProps {
  images: string[];
  title: string;
  category?: string;
}

export function GallerySlideshow({ images, title, category }: GallerySlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter out any empty or invalid strings
  const validImages = images.map(img => img.trim()).filter(Boolean);

  useEffect(() => {
    if (validImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % validImages.length);
    }, 4500); // 4.5 seconds per photo
    return () => clearInterval(interval);
  }, [validImages.length]);

  useEffect(() => {
    if (validImages.length <= 1) return;
    const nextIdx = (currentIndex + 1) % validImages.length;
    const preload = new window.Image();
    preload.src = validImages[nextIdx];
  }, [currentIndex, validImages]);

  if (validImages.length === 0) {
    return (
      <div className="w-full h-full bg-muted flex items-center justify-center text-xs text-muted-foreground">
        Tidak ada foto
      </div>
    );
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-muted aspect-[16/10] w-full h-full select-none">
      {/* Smooth Crossfade Image Layer (No jarring rewind) */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1.0] }}
          className="absolute inset-0 w-full h-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={validImages[currentIndex]}
            alt={`${title} - foto ${currentIndex + 1}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Bottom Vignette Gradient & Captions */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none flex flex-col justify-end p-4 sm:p-5 z-10">
        <div className="flex items-end justify-between gap-3">
          <div className="flex-1 min-w-0">
            {category && (
              <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block mb-1">
                {category}
              </span>
            )}
            <h4 className="text-white font-bold text-xs sm:text-sm leading-snug line-clamp-2 drop-shadow-xs">
              {title}
            </h4>
          </div>

          {/* Indicator Dots if multiple photos exist */}
          {validImages.length > 1 && (
            <div className="flex items-center gap-1.5 shrink-0 bg-black/40 backdrop-blur-xs px-2 py-1 rounded-full mb-0.5">
              {validImages.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-400 ${
                    idx === currentIndex
                      ? "w-4 bg-white"
                      : "w-1.5 bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
