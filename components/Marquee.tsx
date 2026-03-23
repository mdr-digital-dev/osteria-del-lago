export default function Marquee() {
  const text =
    "Handmade Pasta · Fresh Seasonal Ingredients · Imported Italian Wines · Private Dining Available · Open for Dinner Nightly · Wood-Fired Specialties · Family Recipes · ";
  const repeated = text.repeat(4);

  return (
    <div
      className="w-full overflow-hidden"
      style={{ backgroundColor: "#2D1B1B", borderTop: "1px solid rgba(201,168,76,0.18)", borderBottom: "1px solid rgba(201,168,76,0.18)", padding: "0.9rem 0" }}
    >
      <div className="flex whitespace-nowrap animate-marquee">
        <span
          style={{
            fontFamily: "var(--font-cormorant-var)",
            fontStyle: "italic",
            fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
            color: "rgba(201,168,76,0.85)",
            letterSpacing: "0.06em",
          }}
        >
          {repeated}
        </span>
        <span
          aria-hidden
          style={{
            fontFamily: "var(--font-cormorant-var)",
            fontStyle: "italic",
            fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
            color: "rgba(201,168,76,0.85)",
            letterSpacing: "0.06em",
          }}
        >
          {repeated}
        </span>
      </div>
    </div>
  );
}
