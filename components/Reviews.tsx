"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { REVIEWS } from "@/lib/constants";
import { staggerContainer, fadeUp } from "@/lib/animations";

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((p) => (p + 1) % REVIEWS.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + REVIEWS.length) % REVIEWS.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, [next]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.55, ease: "easeOut" as const } },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0, transition: { duration: 0.4, ease: "easeIn" as const } }),
  };

  return (
    <section
      ref={ref}
      style={{ backgroundColor: "#F5F0E8", padding: "clamp(4rem, 8vw, 7rem) 0" }}
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <div style={{ width: "40px", height: "1px", backgroundColor: "#C9A84C", opacity: 0.6 }} />
            <span className="section-label" style={{ color: "#B85C38" }}>Guest Experiences</span>
            <div style={{ width: "40px", height: "1px", backgroundColor: "#C9A84C", opacity: 0.6 }} />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-cormorant-var)",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              color: "#1A1A1A",
            }}
          >
            What Our Guests Say
          </motion.h2>
        </motion.div>

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#C9A84C" stroke="none">
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
            </svg>
          ))}
        </div>

        {/* Review carousel */}
        <div className="relative overflow-hidden" style={{ minHeight: "200px" }}>
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="text-center px-4"
            >
              <blockquote
                style={{
                  fontFamily: "var(--font-cormorant-var)",
                  fontStyle: "italic",
                  fontWeight: 400,
                  fontSize: "clamp(1.15rem, 3vw, 1.55rem)",
                  color: "#2D1B1B",
                  lineHeight: 1.65,
                  marginBottom: "1.5rem",
                }}
              >
                &ldquo;{REVIEWS[current].text}&rdquo;
              </blockquote>
              <div
                style={{
                  fontFamily: "var(--font-dm-sans-var)",
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#888",
                }}
              >
                — {REVIEWS[current].name}, {REVIEWS[current].location}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            onClick={prev}
            aria-label="Previous review"
            style={{
              background: "none",
              border: "1px solid rgba(45,27,27,0.25)",
              borderRadius: "50%",
              width: "38px",
              height: "38px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#2D1B1B",
              transition: "border-color 0.2s",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <div className="flex gap-2">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                aria-label={`Review ${i + 1}`}
                style={{
                  width: i === current ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  backgroundColor: i === current ? "#C9A84C" : "rgba(201,168,76,0.3)",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next review"
            style={{
              background: "none",
              border: "1px solid rgba(45,27,27,0.25)",
              borderRadius: "50%",
              width: "38px",
              height: "38px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#2D1B1B",
              transition: "border-color 0.2s",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
