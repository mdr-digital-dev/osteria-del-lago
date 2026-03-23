"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { RESTAURANT } from "@/lib/constants";
import { staggerContainer, fadeUp, slideInLeft, slideInRight } from "@/lib/animations";

const TIMES = [
  "5:00 PM","5:30 PM","6:00 PM","6:30 PM","7:00 PM","7:30 PM",
  "8:00 PM","8:30 PM","9:00 PM","9:30 PM",
];

export default function Reservations() {
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    fontFamily: "var(--font-dm-sans-var)",
    fontSize: "0.85rem",
    color: "#F5F0E8",
    backgroundColor: "rgba(245,240,232,0.06)",
    border: "1px solid rgba(245,240,232,0.15)",
    borderRadius: "2px",
    padding: "0.8rem 1rem",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--font-dm-sans-var)",
    fontSize: "9px",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "rgba(245,240,232,0.5)",
    display: "block",
    marginBottom: "0.4rem",
  };

  return (
    <section
      id="reservations"
      ref={ref}
      style={{ backgroundColor: "#2D1B1B", padding: "clamp(4rem, 8vw, 7rem) 0" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left: info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
              <div className="gold-line" />
              <span className="section-label">Reservations</span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-cormorant-var)",
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: "clamp(2rem, 5vw, 3.2rem)",
                color: "#F5F0E8",
                lineHeight: 1.15,
                marginBottom: "1.2rem",
              }}
            >
              Reserve Your Table
            </motion.h2>

            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-dm-sans-var)",
                fontWeight: 300,
                fontSize: "0.9rem",
                color: "rgba(245,240,232,0.6)",
                lineHeight: 1.8,
                marginBottom: "2.5rem",
              }}
            >
              We recommend reserving in advance, especially on weekends. For parties of 8 or more,
              please call us directly. Private dining rooms available for special occasions.
            </motion.p>

            {/* Hours */}
            <motion.div variants={fadeUp}>
              {RESTAURANT.hours.map((h) => (
                <div
                  key={h.days}
                  className="flex justify-between py-3"
                  style={{ borderBottom: "1px solid rgba(245,240,232,0.08)" }}
                >
                  <span style={{ fontFamily: "var(--font-dm-sans-var)", fontSize: "0.82rem", color: "rgba(245,240,232,0.55)" }}>
                    {h.days}
                  </span>
                  <span style={{ fontFamily: "var(--font-cormorant-var)", fontStyle: "italic", fontSize: "0.95rem", color: "#C9A84C" }}>
                    {h.hours}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6">
              <a
                href={`tel:${RESTAURANT.phone}`}
                style={{
                  fontFamily: "var(--font-cormorant-var)",
                  fontStyle: "italic",
                  fontSize: "1.3rem",
                  color: "#F5F0E8",
                  textDecoration: "none",
                }}
              >
                {RESTAURANT.phone}
              </a>
            </motion.div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center text-center"
                style={{ minHeight: "400px" }}
              >
                <div style={{ color: "#C9A84C", marginBottom: "1rem" }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "var(--font-cormorant-var)", fontStyle: "italic", fontSize: "1.8rem", color: "#F5F0E8", marginBottom: "0.6rem" }}>
                  Request Received
                </h3>
                <p style={{ fontFamily: "var(--font-dm-sans-var)", fontSize: "0.85rem", color: "rgba(245,240,232,0.55)" }}>
                  We&apos;ll confirm your reservation by email within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={labelStyle}>Full Name</label>
                    <input type="text" required placeholder="Maria Rossi" style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,232,0.15)")} />
                  </div>
                  <div>
                    <label style={labelStyle}>Email</label>
                    <input type="email" required placeholder="maria@example.com" style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,232,0.15)")} />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Phone</label>
                  <input type="tel" placeholder="(630) 555-0000" style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,232,0.15)")} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={labelStyle}>Date</label>
                    <input type="date" required style={{ ...inputStyle, colorScheme: "dark" }}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,232,0.15)")} />
                  </div>
                  <div>
                    <label style={labelStyle}>Time</label>
                    <select style={{ ...inputStyle, cursor: "pointer" }}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,232,0.15)")}>
                      {TIMES.map((t) => <option key={t} value={t} style={{ backgroundColor: "#2D1B1B" }}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Party Size</label>
                  <select style={{ ...inputStyle, cursor: "pointer" }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,232,0.15)")}>
                    {[1,2,3,4,5,6,7,"8+"].map((n) => <option key={n} value={n} style={{ backgroundColor: "#2D1B1B" }}>{n} {typeof n === "number" && n === 1 ? "Guest" : "Guests"}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Special Requests</label>
                  <textarea
                    rows={3}
                    placeholder="Allergies, anniversaries, dietary needs..."
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,232,0.15)")}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    fontFamily: "var(--font-dm-sans-var)",
                    fontSize: "10px",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "#1A1A1A",
                    backgroundColor: "#C9A84C",
                    padding: "1rem",
                    border: "none",
                    borderRadius: "2px",
                    cursor: "pointer",
                    fontWeight: 500,
                    transition: "background-color 0.2s",
                    marginTop: "0.5rem",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#D4B86A")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#C9A84C")}
                >
                  Request Reservation
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
