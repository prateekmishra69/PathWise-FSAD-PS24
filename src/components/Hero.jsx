import { ArrowRight, Play, Sparkles } from "lucide-react";
import { useState } from "react";

const floatingCards = [
  { top: "18%", left: "4%", label: "Matched Careers", value: "12 paths", color: "var(--teal-pale)", accent: "var(--teal)", delay: "0s" },
  { top: "60%", left: "2%", label: "Your Aptitude Score", value: "87/100", color: "var(--amber-pale)", accent: "var(--amber)", delay: "0.3s" },
  { top: "20%", right: "3%", label: "Sessions Scheduled", value: "Today 3PM", color: "var(--coral-pale)", accent: "var(--coral)", delay: "0.6s" },
  { top: "65%", right: "4%", label: "Top Counsellor Match", value: "Dr. Priya S.", color: "#ede9fe", accent: "var(--violet)", delay: "0.9s" },
];

export default function Hero() {
  const [email, setEmail] = useState("");

  return (
    <section style={{
      minHeight: "100vh",
      background: "linear-gradient(145deg, var(--navy) 0%, #0d4f5c 45%, var(--teal) 100%)",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      paddingTop: 70,
    }}>
      {/* Background texture dots */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
        pointerEvents: "none",
      }} />

      {/* Glow blobs */}
      <div style={{
        position: "absolute", top: "10%", right: "15%",
        width: 400, height: 400,
        background: "radial-gradient(circle, rgba(10,124,110,0.3) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "5%", left: "10%",
        width: 300, height: 300,
        background: "radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />

      {/* Floating cards */}
      {floatingCards.map((card, i) => (
        <div key={i} style={{
          position: "absolute",
          top: card.top, left: card.left, right: card.right,
          background: "rgba(255,255,255,0.96)",
          borderRadius: "var(--radius)",
          padding: "12px 18px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          minWidth: 160,
          animation: `float 4s ease-in-out ${card.delay} infinite`,
          display: "flex", flexDirection: "column", gap: 4,
          backdropFilter: "blur(8px)",
        }} className="hero-float-card">
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: card.accent }} />
            <span style={{ fontSize: 11, color: "var(--muted)", fontWeight: 500 }}>{card.label}</span>
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>{card.value}</span>
        </div>
      ))}

      <div className="container" style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "80px 24px" }}>
        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: 100, padding: "6px 16px",
          marginBottom: 28,
          animation: "fadeUp 0.6s ease forwards",
        }}>
          <Sparkles size={14} color="#f59e0b" />
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.9)", fontWeight: 500 }}>FSAD-PS24 Career Guidance Platform</span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2.6rem, 6vw, 5rem)",
          fontWeight: 700,
          color: "#fff",
          lineHeight: 1.08,
          letterSpacing: "-1.5px",
          marginBottom: 20,
          maxWidth: 780, margin: "0 auto 20px",
          animation: "fadeUp 0.7s 0.1s ease both",
        }}>
          Discover the Career<br />
          <span style={{
            fontStyle: "italic",
            background: "linear-gradient(90deg, #6ee7df, #f59e0b, #6ee7df)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite",
          }}>You Were Meant For</span>
        </h1>

        {/* Subtext */}
        <p style={{
          fontSize: "clamp(1rem, 2vw, 1.2rem)",
          color: "rgba(255,255,255,0.72)",
          maxWidth: 560, margin: "0 auto 40px",
          lineHeight: 1.7,
          animation: "fadeUp 0.7s 0.2s ease both",
        }}>
          AI-powered assessments, 1-on-1 expert counseling, and personalized career roadmaps — all in one platform built for students.
        </p>

        {/* Email CTA */}
        <div style={{
          display: "flex", gap: 0, maxWidth: 480, margin: "0 auto 20px",
          background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.2)", borderRadius: 12,
          overflow: "hidden",
          animation: "fadeUp 0.7s 0.3s ease both",
        }}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              flex: 1, padding: "16px 20px",
              background: "transparent", border: "none", outline: "none",
              color: "#fff", fontSize: 15,
              fontFamily: "var(--font-body)",
            }}
          />
          <button style={{
            padding: "14px 22px",
            background: "var(--amber)", color: "#fff",
            fontSize: 14, fontWeight: 700,
            display: "flex", alignItems: "center", gap: 6,
            whiteSpace: "nowrap", transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#d97706"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "var(--amber)"; }}
          >
            Start Free <ArrowRight size={16} />
          </button>
        </div>

        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginBottom: 48, animation: "fadeUp 0.7s 0.35s ease both" }}>
          Free career assessment · No credit card required
        </p>

        {/* Video CTA */}
        <button style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: 100, padding: "12px 22px",
          color: "#fff", fontSize: 14, fontWeight: 500,
          transition: "all 0.2s",
          animation: "fadeUp 0.7s 0.4s ease both",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.18)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
        >
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative",
          }}>
            <div style={{
              position: "absolute", width: 34, height: 34, borderRadius: "50%",
              border: "2px solid rgba(255,255,255,0.6)",
              animation: "pulse-ring 1.8s ease-out infinite",
            }} />
            <Play size={13} fill="var(--teal)" color="var(--teal)" />
          </div>
          Watch how it works
        </button>

        {/* Trust bar */}
        <div style={{
          marginTop: 64,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 32, flexWrap: "wrap",
          animation: "fadeUp 0.7s 0.5s ease both",
        }}>
          {[
            { n: "50,000+", label: "Students Guided" },
            { n: "1,200+", label: "Career Counsellors" },
            { n: "300+", label: "Career Paths" },
            { n: "4.9★", label: "Average Rating" },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#fff", fontFamily: "var(--font-display)" }}>{stat.n}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-float-card { display: none; }
        }
      `}</style>
    </section>
  );
}