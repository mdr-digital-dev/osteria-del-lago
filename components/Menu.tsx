"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { MENU } from "@/lib/constants";
import { staggerContainer, fadeUp } from "@/lib/animations";

type TabKey = keyof typeof MENU;
const TABS: TabKey[] = ["Antipasti", "Pasta", "Secondi", "Dolci", "Vini"];

export default function Menu() {
  const [active, setActive] = useState<TabKey>("Antipasti");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="menu"
      ref={ref}
      style={{ backgroundColor: "#1A1A1A", padding: "clamp(4rem, 8vw, 7rem) 0" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">Il Menu</span>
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
              letterSpacing: "0.02em",
            }}
          >
            Crafted with Passion
          </motion.h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center flex-wrap gap-1 mb-10">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              style={{
                fontFamily: "var(--font-dm-sans-var)",
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "0.65rem 1.4rem",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: active === tab ? "#C9A84C" : "rgba(245,240,232,0.45)",
                borderBottom: active === tab ? "1px solid #C9A84C" : "1px solid transparent",
                transition: "all 0.2s",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Items */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {MENU[active].map((item, i) => (
            <div
              key={i}
              className="flex items-baseline justify-between gap-4 py-5"
              style={{
                borderBottom: "1px solid rgba(245,240,232,0.07)",
              }}
            >
              <div className="flex-1">
                <div
                  style={{
                    fontFamily: "var(--font-cormorant-var)",
                    fontWeight: 500,
                    fontSize: "clamp(1.05rem, 2.5vw, 1.25rem)",
                    color: "#F5F0E8",
                    marginBottom: "0.25rem",
                    letterSpacing: "0.01em",
                  }}
                >
                  {item.name}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-dm-sans-var)",
                    fontWeight: 300,
                    fontSize: "0.82rem",
                    color: "rgba(245,240,232,0.45)",
                    letterSpacing: "0.03em",
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </div>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-cormorant-var)",
                  fontStyle: "italic",
                  fontSize: "1.1rem",
                  color: "#C9A84C",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                {item.price}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Note */}
        <p
          className="text-center mt-8"
          style={{
            fontFamily: "var(--font-dm-sans-var)",
            fontSize: "0.75rem",
            color: "rgba(245,240,232,0.3)",
            letterSpacing: "0.06em",
          }}
        >
          Menu changes seasonally. Please inform your server of any dietary restrictions.
        </p>
      </div>
    </section>
  );
}
