"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, fadeUp, slideInLeft, slideInRight } from "@/lib/animations";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      style={{ backgroundColor: "#F5F0E8", padding: "clamp(4rem, 8vw, 7rem) 0" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
              <div style={{ width: "40px", height: "1px", backgroundColor: "#C9A84C", opacity: 0.7 }} />
              <span className="section-label" style={{ color: "#B85C38" }}>Our Story</span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-cormorant-var)",
                fontWeight: 500,
                fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
                color: "#1A1A1A",
                lineHeight: 1.15,
                marginBottom: "1.5rem",
                letterSpacing: "0.01em",
              }}
            >
              A Labor of Love,<br />
              <em>Rooted in Italy</em>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-dm-sans-var)",
                fontWeight: 300,
                fontSize: "0.97rem",
                color: "#444",
                lineHeight: 1.85,
                marginBottom: "1.1rem",
              }}
            >
              Osteria del Lago was born from a simple conviction: that great Italian food isn&apos;t
              complicated, it just requires extraordinary ingredients and unwavering respect for
              tradition. Our founder spent years cooking in the kitchens of Emilia-Romagna and
              Tuscany before bringing those lessons to the Chicago suburbs.
            </motion.p>

            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-dm-sans-var)",
                fontWeight: 300,
                fontSize: "0.97rem",
                color: "#444",
                lineHeight: 1.85,
                marginBottom: "1.1rem",
              }}
            >
              Every pasta is rolled by hand each morning. Every sauce begins with San Marzano
              tomatoes. Our wine cellar is curated from the finest small producers across Italy —
              because a great meal deserves an equally great glass.
            </motion.p>

            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-dm-sans-var)",
                fontWeight: 300,
                fontSize: "0.97rem",
                color: "#444",
                lineHeight: 1.85,
                marginBottom: "2rem",
              }}
            >
              We are proud to call Naperville home, and even prouder to share the flavors of Italy
              with our neighbors, friends, and the families who return year after year to celebrate
              life&apos;s finest moments around our table.
            </motion.p>

            <motion.div variants={fadeUp} style={{ borderTop: "1px solid rgba(201,168,76,0.4)", paddingTop: "1.5rem", marginBottom: "2rem" }} />

            <motion.a
              variants={fadeUp}
              href="#menu"
              style={{
                fontFamily: "var(--font-dm-sans-var)",
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#2D1B1B",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontWeight: 500,
              }}
            >
              Explore Our Menu
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m9 18 6-6-6-6" /></svg>
            </motion.a>

            {/* Stats */}
            <motion.div variants={fadeUp} className="flex gap-6 mt-8 flex-wrap">
              {[
                { label: "Est.", value: "2008" },
                { label: "Fresh", value: "Daily" },
                { label: "Wines", value: "80+" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    style={{
                      fontFamily: "var(--font-cormorant-var)",
                      fontStyle: "italic",
                      fontSize: "2rem",
                      color: "#2D1B1B",
                      lineHeight: 1,
                    }}
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-dm-sans-var)",
                      fontSize: "9px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#888",
                      marginTop: "0.3rem",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Photo */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative lg:pr-5 lg:pb-5"
            style={{ height: "clamp(320px, 55vw, 580px)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=90"
              alt="Osteria del Lago dining room"
              className="w-full h-full object-cover"
              style={{ borderRadius: "2px" }}
            />
            {/* Gold frame accent — desktop only */}
            <div
              className="hidden lg:block"
              style={{
                position: "absolute",
                bottom: "0",
                right: "0",
                width: "80%",
                height: "80%",
                border: "1px solid rgba(201,168,76,0.35)",
                borderRadius: "2px",
                pointerEvents: "none",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
