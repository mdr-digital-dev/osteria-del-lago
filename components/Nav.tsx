"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reservations" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? "rgba(26,26,26,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "none",
          padding: scrolled ? "0.85rem 0" : "1.4rem 0",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="transition-opacity hover:opacity-80"
            style={{
              fontFamily: "var(--font-cormorant-var)",
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
              color: "#F5F0E8",
              letterSpacing: "0.04em",
              textDecoration: "none",
            }}
          >
            {RESTAURANT.name}
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                style={{
                  fontFamily: "var(--font-dm-sans-var)",
                  fontSize: "11px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(245,240,232,0.75)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,232,0.75)")}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#reservations"
              style={{
                fontFamily: "var(--font-dm-sans-var)",
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#1A1A1A",
                backgroundColor: "#C9A84C",
                padding: "0.55rem 1.3rem",
                borderRadius: "2px",
                textDecoration: "none",
                fontWeight: 500,
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#D4B86A")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#C9A84C")}
            >
              Reserve a Table
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            style={{ color: "#F5F0E8", background: "none", border: "none", cursor: "pointer" }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55] flex flex-col items-center justify-center overflow-y-auto"
            style={{ backgroundColor: "rgba(26,26,26,0.98)" }}
          >
            <nav className="flex flex-col items-center gap-8">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{
                    fontFamily: "var(--font-cormorant-var)",
                    fontStyle: "italic",
                    fontSize: "2rem",
                    color: "#F5F0E8",
                    textDecoration: "none",
                    letterSpacing: "0.05em",
                  }}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#reservations"
                onClick={() => setOpen(false)}
                style={{
                  fontFamily: "var(--font-dm-sans-var)",
                  fontSize: "11px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#1A1A1A",
                  backgroundColor: "#C9A84C",
                  padding: "0.75rem 2rem",
                  borderRadius: "2px",
                  textDecoration: "none",
                  marginTop: "0.5rem",
                }}
              >
                Reserve a Table
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
