"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { staggerContainer, fadeUp, slideInLeft, slideInRight } from "@/lib/animations";

export default function VisitUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="visit"
      ref={ref}
      style={{ backgroundColor: "#1A1A1A", padding: "clamp(4rem, 8vw, 7rem) 0" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden" style={{ borderRadius: "2px" }}>

          {/* Map placeholder */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative flex items-end"
            style={{
              minHeight: "clamp(260px, 50vw, 380px)",
              background: "linear-gradient(135deg, #2D1B1B 0%, #1A1A1A 100%)",
            }}
          >
            {/* Decorative map grid lines */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: "linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }} />
            {/* Pin */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div style={{ color: "#C9A84C", marginBottom: "0.75rem", display: "flex", justifyContent: "center" }}>
                  <MapPin size={36} strokeWidth={1.2} />
                </div>
                <div style={{ fontFamily: "var(--font-cormorant-var)", fontStyle: "italic", fontSize: "1.3rem", color: "#F5F0E8", marginBottom: "0.3rem" }}>
                  Naperville, IL
                </div>
                <div style={{ fontFamily: "var(--font-dm-sans-var)", fontSize: "11px", letterSpacing: "0.14em", color: "rgba(245,240,232,0.45)" }}>
                  {RESTAURANT.address}
                </div>
              </div>
            </div>
            {/* Valet tag */}
            <div
              className="absolute bottom-4 left-4"
              style={{
                backgroundColor: "rgba(201,168,76,0.12)",
                border: "1px solid rgba(201,168,76,0.3)",
                padding: "0.45rem 0.9rem",
                borderRadius: "2px",
              }}
            >
              <span style={{ fontFamily: "var(--font-dm-sans-var)", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A84C" }}>
                Valet Parking Available
              </span>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{ backgroundColor: "#252525", padding: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
              <div className="gold-line" />
              <span className="section-label">Find Us</span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-cormorant-var)",
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                color: "#F5F0E8",
                marginBottom: "2rem",
              }}
            >
              Come Visit Us
            </motion.h2>

            {[
              { icon: <MapPin size={16} strokeWidth={1.5} />, label: "Address", value: RESTAURANT.address },
              { icon: <Phone size={16} strokeWidth={1.5} />, label: "Phone", value: RESTAURANT.phone },
              { icon: <Mail size={16} strokeWidth={1.5} />, label: "Email", value: RESTAURANT.email },
            ].map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="flex gap-3 py-4"
                style={{ borderBottom: "1px solid rgba(245,240,232,0.07)" }}
              >
                <div style={{ color: "#C9A84C", flexShrink: 0, marginTop: "1px" }}>{item.icon}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-dm-sans-var)", fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(245,240,232,0.35)", marginBottom: "0.2rem" }}>
                    {item.label}
                  </div>
                  <div style={{ fontFamily: "var(--font-dm-sans-var)", fontSize: "0.88rem", color: "rgba(245,240,232,0.75)" }}>
                    {item.value}
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div variants={fadeUp} className="mt-6">
              <div className="flex gap-2 items-center mb-3" style={{ color: "#C9A84C" }}>
                <Clock size={16} strokeWidth={1.5} />
                <span style={{ fontFamily: "var(--font-dm-sans-var)", fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(245,240,232,0.35)" }}>
                  Hours
                </span>
              </div>
              {RESTAURANT.hours.map((h) => (
                <div key={h.days} className="flex justify-between py-2" style={{ borderBottom: "1px solid rgba(245,240,232,0.06)" }}>
                  <span style={{ fontFamily: "var(--font-dm-sans-var)", fontSize: "0.8rem", color: "rgba(245,240,232,0.5)" }}>{h.days}</span>
                  <span style={{ fontFamily: "var(--font-cormorant-var)", fontStyle: "italic", fontSize: "0.9rem", color: "#C9A84C" }}>{h.hours}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
