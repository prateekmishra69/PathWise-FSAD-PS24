import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  {
    label: "For Students",
    children: ["Career Assessment", "Explore Career Paths", "Schedule Counseling", "Success Stories"],
  },
  {
    label: "For Counsellors",
    children: ["Join as Counsellor", "Dashboard", "Resources"],
  },
  { label: "Career Paths" },
  { label: "About Us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "none",
      transition: "all 0.3s ease",
      padding: "0",
    }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
        {/* Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "linear-gradient(135deg, var(--teal) 0%, var(--teal-light) 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ color: "#fff", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>P</span>
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 22, color: scrolled ? "var(--ink)" : "var(--white)", letterSpacing: "-0.5px" }}>
            PathWise
          </span>
        </a>

        {/* Desktop Nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }} className="desktop-nav">
          {navLinks.map((link, i) => (
            <div
              key={i}
              style={{ position: "relative" }}
              onMouseEnter={() => link.children && setActiveDropdown(i)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button style={{
                display: "flex", alignItems: "center", gap: 4,
                padding: "8px 14px", borderRadius: 8,
                color: scrolled ? "var(--ink-light)" : "rgba(255,255,255,0.9)",
                fontSize: 14, fontWeight: 500,
                transition: "all 0.2s",
                background: activeDropdown === i ? (scrolled ? "var(--surface)" : "rgba(255,255,255,0.12)") : "transparent",
              }}>
                {link.label}
                {link.children && <ChevronDown size={14} style={{ opacity: 0.6 }} />}
              </button>

              {link.children && activeDropdown === i && (
                <div style={{
                  position: "absolute", top: "calc(100% + 6px)", left: 0,
                  background: "#fff", borderRadius: "var(--radius)",
                  boxShadow: "var(--shadow-lg)", border: "1px solid var(--border)",
                  minWidth: 200, overflow: "hidden",
                  animation: "fadeUp 0.2s ease",
                }}>
                  {link.children.map((child, j) => (
                    <a key={j} href="#" style={{
                      display: "block", padding: "11px 18px",
                      fontSize: 13, color: "var(--ink-light)",
                      fontWeight: 500,
                      borderBottom: j < link.children.length - 1 ? "1px solid var(--border)" : "none",
                      transition: "background 0.15s",
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = "var(--surface)"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    >
                      {child}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }} className="desktop-nav">
          <button style={{
            padding: "9px 18px", borderRadius: 8,
            color: scrolled ? "var(--ink)" : "#fff",
            fontSize: 14, fontWeight: 500,
            border: `1px solid ${scrolled ? "var(--border)" : "rgba(255,255,255,0.3)"}`,
            transition: "all 0.2s",
          }}>Log In</button>
          <button style={{
            padding: "9px 20px", borderRadius: 8,
            background: "var(--teal)", color: "#fff",
            fontSize: 14, fontWeight: 600,
            boxShadow: "0 2px 12px rgba(10,124,110,0.3)",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--teal-light)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "var(--teal)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >Get Started Free</button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ color: scrolled ? "var(--ink)" : "#fff", display: "none" }}
          className="mobile-toggle"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          background: "#fff", borderTop: "1px solid var(--border)",
          padding: "16px 24px 24px",
        }}>
          {navLinks.map((link, i) => (
            <a key={i} href="#" style={{
              display: "block", padding: "12px 0",
              color: "var(--ink-light)", fontWeight: 500,
              borderBottom: "1px solid var(--border)", fontSize: 15,
            }}>{link.label}</a>
          ))}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
            <button style={{ padding: "12px", border: "1px solid var(--border)", borderRadius: 8, fontWeight: 500 }}>Log In</button>
            <button style={{ padding: "12px", background: "var(--teal)", color: "#fff", borderRadius: 8, fontWeight: 600 }}>Get Started Free</button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}