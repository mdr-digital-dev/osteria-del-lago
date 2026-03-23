"use client";

import { RESTAURANT } from "@/lib/constants";

export default function Footer() {
  const links = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reservations" },
];

  return (
    <footer style={{ backgroundColor: "#111111", borderTop: "1px solid rgba(201,168,76,0.12)", padding: "3rem 1.5rem 2rem" }}>
      <div className="max-w-5xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-6">
          <span
            style={{
              fontFamily: "var(--font-cormorant-var)",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "1.8rem",
              color: "#F5F0E8",
              letterSpacing: "0.04em",
            }}
          >
            {RESTAURANT.name}
          </span>
        </div>

        {/* Gold divider */}
        <div className="flex justify-center mb-6">
          <div style={{ width: "60px", height: "1px", backgroundColor: "#C9A84C", opacity: 0.4 }} />
        </div>

        {/* Nav links */}
        <nav className="flex justify-center flex-wrap gap-6 mb-6">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                fontFamily: "var(--font-dm-sans-var)",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(245,240,232,0.4)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,232,0.4)")}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Social icons */}
        <div className="flex justify-center gap-4 mb-8">
          <a
            href={RESTAURANT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            style={{ color: "rgba(245,240,232,0.35)", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,232,0.35)")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
            </svg>
          </a>
          <a
            href={RESTAURANT.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            style={{ color: "rgba(245,240,232,0.35)", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,232,0.35)")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p style={{ fontFamily: "var(--font-dm-sans-var)", fontSize: "9px", letterSpacing: "0.14em", color: "rgba(245,240,232,0.2)", marginBottom: "0.3rem" }}>
            © {new Date().getFullYear()} {RESTAURANT.name}. All rights reserved.
          </p>
          <p style={{ fontFamily: "var(--font-cormorant-var)", fontStyle: "italic", fontSize: "0.8rem", color: "rgba(201,168,76,0.3)" }}>
            Crafted with care in the Chicago suburbs
          </p>
        </div>
      </div>
    </footer>
  );
}
