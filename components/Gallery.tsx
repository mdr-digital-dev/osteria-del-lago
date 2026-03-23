"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { X } from "lucide-react";
import { GALLERY_IMAGES } from "@/lib/constants";
import { staggerContainer, fadeUp } from "@/lib/animations";

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const getUrl = (id: string) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=90`;

  return (
    <section
      id="gallery"
      ref={ref}
      style={{ backgroundColor: "#252525", padding: "clamp(4rem, 8vw, 7rem) 0" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">La Cucina</span>
            <div className="gold-line" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-cormorant-var)",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              color: "#F5F0E8",
            }}
          >
            From Our Kitchen
          </motion.h2>
        </motion.div>

        {/* Masonry grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="columns-1 sm:columns-2 lg:columns-3 gap-4"
          style={{ columnGap: "1rem" }}
        >
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={img.id}
              variants={fadeUp}
              className="relative overflow-hidden cursor-pointer mb-4 group"
              style={{ borderRadius: "2px", breakInside: "avoid" }}
              onClick={() => setLightbox(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getUrl(img.id)}
                alt={img.alt}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ display: "block" }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{ backgroundColor: "rgba(45,27,27,0.45)", border: "1px solid rgba(201,168,76,0.4)" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.2">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 z-[60]"
              style={{ background: "none", border: "none", color: "#C9A84C", cursor: "pointer" }}
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={`https://images.unsplash.com/photo-${GALLERY_IMAGES[lightbox].id}?auto=format&fit=crop&w=1400&q=95`}
              alt={GALLERY_IMAGES[lightbox].alt}
              className="max-w-full max-h-[88vh] object-contain"
              style={{ borderRadius: "2px" }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
