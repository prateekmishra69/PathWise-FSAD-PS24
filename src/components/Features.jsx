import { Brain, CalendarCheck, Compass, BarChart3, Users, BookOpen } from "lucide-react";

const features = [
  {
    icon: Brain,
    color: "var(--teal)",
    bg: "var(--teal-pale)",
    title: "AI Career Assessment",
    desc: "Multi-dimensional psychometric tests that analyze your interests, aptitude, personality, and values to surface the careers most aligned with who you are.",
  },
  {
    icon: CalendarCheck,
    color: "var(--coral)",
    bg: "var(--coral-pale)",
    title: "Schedule Counseling Sessions",
    desc: "Book 1-on-1 video sessions with verified career counsellors. Choose by specialty, language, or availability — anytime, anywhere.",
  },
  {
    icon: Compass,
    color: "var(--violet)",
    bg: "#ede9fe",
    title: "Explore Career Paths",
    desc: "Browse 300+ detailed career guides covering roles, required skills, salary outlook, and real growth trajectories across every industry.",
  },
  {
    icon: BarChart3,
    color: "var(--amber)",
    bg: "var(--amber-pale)",
    title: "Admin Analytics Dashboard",
    desc: "Admins can track student engagement, manage counsellor assignments, monitor resource utilization, and generate detailed reports.",
  },
  {
    icon: Users,
    color: "var(--teal)",
    bg: "var(--teal-pale)",
    title: "Expert Counsellor Network",
    desc: "Connect students with pre-vetted career counsellors across 50+ specializations including STEM, arts, business, and emerging fields.",
  },
  {
    icon: BookOpen,
    color: "var(--coral)",
    bg: "var(--coral-pale)",
    title: "Career Resource Library",
    desc: "Access curated articles, webinars, skill roadmaps, and industry reports — all organized and managed by platform admins.",
  },
];

export default function Features() {
  return (
    <section style={{ padding: "96px 0", background: "var(--white)" }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 64px" }}>
          <span style={{
            display: "inline-block",
            background: "var(--teal-pale)", color: "var(--teal)",
            fontSize: 12, fontWeight: 700, letterSpacing: "1.5px",
            padding: "6px 14px", borderRadius: 100, marginBottom: 16,
            textTransform: "uppercase",
          }}>Platform Features</span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            fontWeight: 700, lineHeight: 1.2,
            color: "var(--ink)", letterSpacing: "-0.5px",
            marginBottom: 16,
          }}>
            Everything you need to<br />
            <em>navigate your future</em>
          </h2>
          <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.7 }}>
            A complete career guidance ecosystem — built for students, managed by admins, powered by expert counsellors.
          </p>
        </div>

        {/* Feature grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: 24,
        }}>
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div key={i} style={{
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)", padding: "32px",
                transition: "all 0.25s ease",
                cursor: "pointer",
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                  e.currentTarget.style.borderColor = feat.color;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: feat.bg, display: "flex", alignItems: "center",
                  justifyContent: "center", marginBottom: 20,
                }}>
                  <Icon size={24} color={feat.color} />
                </div>
                <h3 style={{
                  fontFamily: "var(--font-display)", fontSize: 19,
                  fontWeight: 600, color: "var(--ink)", marginBottom: 10,
                  letterSpacing: "-0.2px",
                }}>{feat.title}</h3>
                <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.7 }}>{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}