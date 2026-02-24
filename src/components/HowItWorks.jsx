import { ClipboardList, Search, Video, Map } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    num: "01",
    title: "Take the Assessment",
    desc: "Complete our AI-powered career assessment that evaluates your interests, aptitude, and personality across 5 dimensions.",
    color: "var(--teal)",
    bg: "var(--teal-pale)",
  },
  {
    icon: Search,
    num: "02",
    title: "Explore Matched Paths",
    desc: "Discover career paths ranked specifically for you, with detailed insights into education requirements, salaries, and growth.",
    color: "var(--violet)",
    bg: "#ede9fe",
  },
  {
    icon: Video,
    num: "03",
    title: "Book a Counseling Session",
    desc: "Schedule a 1-on-1 video call with an expert counsellor matched to your goals. Get real answers to real questions.",
    color: "var(--coral)",
    bg: "var(--coral-pale)",
  },
  {
    icon: Map,
    num: "04",
    title: "Follow Your Roadmap",
    desc: "Get a personalised action plan with milestones — from course selection to college applications to first job.",
    color: "var(--amber)",
    bg: "var(--amber-pale)",
  },
];

export default function HowItWorks() {
  return (
    <section style={{ padding: "96px 0", background: "var(--white)" }}>
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: 520, margin: "0 auto 64px" }}>
          <span style={{
            display: "inline-block",
            background: "#ede9fe", color: "var(--violet)",
            fontSize: 12, fontWeight: 700, letterSpacing: "1.5px",
            padding: "6px 14px", borderRadius: 100, marginBottom: 16,
            textTransform: "uppercase",
          }}>How It Works</span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            fontWeight: 700, letterSpacing: "-0.5px", lineHeight: 1.2,
            color: "var(--ink)", marginBottom: 14,
          }}>
            From <em>confused</em> to<br />career-ready in 4 steps
          </h2>
          <p style={{ fontSize: 15.5, color: "var(--muted)", lineHeight: 1.7 }}>
            A structured journey that takes you from self-discovery to confident career decisions.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 0,
          position: "relative",
        }}>
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} style={{
                padding: "40px 32px",
                borderRight: i < steps.length - 1 ? "1px dashed var(--border)" : "none",
                position: "relative",
                textAlign: "center",
              }}>
                {/* Step number background */}
                <div style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 80, fontWeight: 700,
                  color: "rgba(0,0,0,0.04)",
                  position: "absolute", top: 16, left: "50%",
                  transform: "translateX(-50%)",
                  lineHeight: 1, userSelect: "none",
                }}>{step.num}</div>

                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{
                    width: 60, height: 60, borderRadius: 16,
                    background: step.bg, display: "flex", alignItems: "center",
                    justifyContent: "center", margin: "0 auto 20px",
                  }}>
                    <Icon size={26} color={step.color} />
                  </div>
                  <h3 style={{
                    fontFamily: "var(--font-display)", fontSize: 18.5,
                    fontWeight: 700, color: "var(--ink)", marginBottom: 10,
                  }}>{step.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7 }}>{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA below */}
        <div style={{ textAlign: "center", marginTop: 52 }}>
          <button style={{
            padding: "16px 36px", borderRadius: 12,
            background: "var(--navy)", color: "#fff",
            fontSize: 15, fontWeight: 700,
            boxShadow: "0 4px 20px rgba(30,58,95,0.3)",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(30,58,95,0.4)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(30,58,95,0.3)"; }}
          >
            Start Your Journey Today →
          </button>
        </div>
      </div>
    </section>
  );
}