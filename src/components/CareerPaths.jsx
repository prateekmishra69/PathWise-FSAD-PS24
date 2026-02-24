import { TrendingUp, ArrowRight } from "lucide-react";

const paths = [
  { emoji: "💻", title: "Technology", sub: "Software Engineering, AI/ML, Cybersecurity", growth: "+22% p.a.", tag: "Hot Field" },
  { emoji: "🏥", title: "Healthcare & Medicine", sub: "MBBS, BDS, Nursing, Healthcare Management", growth: "+15% p.a.", tag: "Stable" },
  { emoji: "⚖️", title: "Law & Legal Services", sub: "Corporate Law, Criminal Law, IP Law", growth: "+10% p.a.", tag: "Evergreen" },
  { emoji: "🎨", title: "Design & Creative", sub: "UX Design, Animation, Architecture", growth: "+18% p.a.", tag: "Rising" },
  { emoji: "📊", title: "Finance & Business", sub: "MBA, CA, Investment Banking", growth: "+12% p.a.", tag: "Stable" },
  { emoji: "✈️", title: "Aviation & Travel", sub: "Pilot Training, Hospitality, Tourism", growth: "+20% p.a.", tag: "Rebounding" },
  { emoji: "🎓", title: "Education & Research", sub: "Teaching, EdTech, Academic Research", growth: "+8% p.a.", tag: "Growing" },
  { emoji: "🌿", title: "Environment & Sustainability", sub: "Environmental Science, Green Energy", growth: "+25% p.a.", tag: "Future" },
];

export default function CareerPaths() {
  return (
    <section style={{ padding: "96px 0", background: "var(--surface)" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 52, flexWrap: "wrap", gap: 20 }}>
          <div>
            <span style={{
              display: "inline-block",
              background: "var(--amber-pale)", color: "#b45309",
              fontSize: 12, fontWeight: 700, letterSpacing: "1.5px",
              padding: "6px 14px", borderRadius: 100, marginBottom: 14,
              textTransform: "uppercase",
            }}>Explore Paths</span>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 700, letterSpacing: "-0.5px", lineHeight: 1.2,
              color: "var(--ink)", maxWidth: 400,
            }}>300+ Career Paths,<br /><em>One Right Fit</em></h2>
          </div>
          <button style={{
            display: "flex", alignItems: "center", gap: 8,
            color: "var(--teal)", fontWeight: 600, fontSize: 14,
            border: "1.5px solid var(--teal)", borderRadius: 8, padding: "10px 18px",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--teal)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--teal)"; }}
          >
            Browse All Paths <ArrowRight size={15} />
          </button>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 16,
        }}>
          {paths.map((path, i) => (
            <div key={i} style={{
              background: "#fff", borderRadius: "var(--radius)",
              border: "1px solid var(--border)", padding: "24px",
              cursor: "pointer", transition: "all 0.25s",
              display: "flex", flexDirection: "column", gap: 12,
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "var(--shadow)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ fontSize: 32 }}>{path.emoji}</span>
                <span style={{
                  background: "var(--teal-pale)", color: "var(--teal)",
                  fontSize: 11, fontWeight: 700, padding: "3px 10px",
                  borderRadius: 100,
                }}>{path.tag}</span>
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>{path.title}</h3>
                <p style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.5 }}>{path.sub}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: "auto" }}>
                <TrendingUp size={13} color="var(--teal)" />
                <span style={{ fontSize: 12, fontWeight: 600, color: "var(--teal)" }}>{path.growth}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}