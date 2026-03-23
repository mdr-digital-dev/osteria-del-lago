"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { RESTAURANT } from "@/lib/constants";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full overflow-hidden"
      style={{ height: "100svh", minHeight: "680px" }}
    >
      {/* Background with parallax */}
      <div
        className="absolute inset-0 scale-110"
        style={{ transform: `translateY(${scrollY * 0.35}px) scale(1.12)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=90"
          alt="Osteria del Lago Italian cuisine"
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.45) saturate(1.1)" }}
        />
      </div>

      {/* Vignette overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.1) 0%, rgba(26,26,26,0.7) 100%), linear-gradient(to bottom, rgba(26,26,26,0.2) 0%, rgba(45,27,27,0.4) 60%, rgba(26,26,26,0.75) 100%)",
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Location label */}
        <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
          <div className="gold-line" />
          <span
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "10px",
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "rgba(201,168,76,0.9)",
            }}
          >
            Chicago Suburbs · Naperville, IL
          </span>
          <div className="gold-line" />
        </motion.div>

        {/* Restaurant name */}
        <motion.h1
          variants={fadeUp}
          style={{
            fontFamily: "var(--font-cormorant)",
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: "clamp(3.2rem, 9vw, 7.5rem)",
            color: "#F5F0E8",
            lineHeight: 1.05,
            letterSpacing: "0.02em",
            marginBottom: "1.2rem",
            textShadow: "0 2px 40px rgba(0,0,0,0.4)",
          }}
        >
          {RESTAURANT.name}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontWeight: 300,
            fontSize: "clamp(0.85rem, 2vw, 1.05rem)",
            color: "rgba(245,240,232,0.7)",
            letterSpacing: "0.12em",
            marginBottom: "2.8rem",
            maxWidth: "480px",
          }}
        >
          {RESTAURANT.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center w-full sm:w-auto px-4 sm:px-0">
          <a
            href="#reservations"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "10px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#1A1A1A",
              backgroundColor: "#C9A84C",
              padding: "1rem 2.4rem",
              borderRadius: "2px",
              textDecoration: "none",
              fontWeight: 500,
              transition: "background-color 0.25s",
              width: "100%",
              textAlign: "center",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#D4B86A")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#C9A84C")}
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "10px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#F5F0E8",
              border: "1px solid rgba(245,240,232,0.45)",
              padding: "1rem 2.4rem",
              borderRadius: "2px",
              textDecoration: "none",
              transition: "border-color 0.25s, color 0.25s",
              width: "100%",
              textAlign: "center",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#C9A84C";
              e.currentTarget.style.color = "#C9A84C";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(245,240,232,0.45)";
              e.currentTarget.style.color = "#F5F0E8";
            }}
          >
            View Menu
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-0 right-0 z-10 flex flex-col items-center gap-2 animate-bounce-slow">
        <span
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "9px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(201,168,76,0.65)",
          }}
        >
          Scroll
        </span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </section>
  );
}
