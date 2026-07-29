const highlights = [
  {
    title: "Investment Driven",
    description:
      "Every project is evaluated with institutional investment discipline to maximize long-term asset value.",
    icon: "📈",
  },
  {
    title: "Hospitality Excellence",
    description:
      "Professional operational standards that improve guest satisfaction, occupancy, and profitability.",
    icon: "⭐",
  },
  {
    title: "Property Revitalization",
    description:
      "Transforming underutilized and distressed assets into productive commercial and hospitality destinations.",
    icon: "🏗️",
  },
  {
    title: "Asset Optimization",
    description:
      "Strategic management focused on increasing operational efficiency and sustainable financial returns.",
    icon: "💎",
  },
];

export default function CompanyHighlights() {
  return (
    <section
          data-aos="fade-left"
      style={{
        padding: "120px 40px",
        background: "linear-gradient(180deg,#F8F6F1 0%,#FFFFFF 100%)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        <span
          style={{
            color: "#D4AF37",
            fontWeight: "700",
            letterSpacing: "4px",
            textTransform: "uppercase",
            fontSize: "15px",
          }}
        >
          Why Audi's Clan
        </span>

        <h2
          style={{
            fontSize: "clamp(38px,5vw,56px)",
            color: "#111827",
            marginTop: "20px",
            marginBottom: "24px",
            lineHeight: "1.15",
            fontFamily: "Georgia",
          }}
        >
          Creating Sustainable Asset Value
        </h2>

        <p
          style={{
            maxWidth: "820px",
            color: "#555",
            fontSize: "clamp(17px,2vw,20px)",
            lineHeight: "1.9",
            marginBottom: "70px",
          }}
        >
          Audi's Clan combines investment expertise, hospitality
          operations, and strategic asset management into one integrated
          platform. We create measurable value through disciplined
          execution, operational excellence, and long-term property
          optimization.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))",
            gap: "32px",
          }}
        >
          {highlights.map((item) => (
            <div
              key={item.title}
              style={{
                background: "#FFFFFF",
                padding: "36px",
                borderRadius: "22px",
                border: "1px solid rgba(212,175,55,.18)",
                boxShadow: "0 20px 45px rgba(0,0,0,.10)",
              }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "18px",
                  background: "rgba(212,175,55,.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "30px",
                  marginBottom: "24px",
                }}
              >
                {item.icon}
              </div>

              <h3
                style={{
                  color: "#111827",
                  fontSize: "28px",
                  marginBottom: "16px",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  color: "#666",
                  lineHeight: "1.9",
                  fontSize: "16px",
                  margin: 0,
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "80px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "24px",
          }}
        >
          {[
            ["15+", "Properties Managed"],
            ["100%", "Client Commitment"],
            ["24/7", "Operational Support"],
            ["ROI", "Investment Focus"],
          ].map(([value, label]) => (
            <div
              key={label}
              style={{
                background: "#111827",
                color: "#FFFFFF",
                padding: "30px",
                borderRadius: "20px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: "40px",
                  fontWeight: "700",
                  color: "#D4AF37",
                  marginBottom: "10px",
                }}
              >
                {value}
              </div>

              <div
                style={{
                  color: "#D1D5DB",
                  fontSize: "16px",
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
