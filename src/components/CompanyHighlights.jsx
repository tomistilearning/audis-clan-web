const highlights = [
  {
    title: "Investment Driven",
    description:
      "Every project is evaluated with institutional investment discipline to maximize long-term asset value.",
  },
  {
    title: "Hospitality Excellence",
    description:
      "Professional operational standards that improve guest satisfaction, occupancy, and profitability.",
  },
  {
    title: "Property Revitalization",
    description:
      "Transforming underutilized and distressed assets into productive commercial and hospitality destinations.",
  },
  {
    title: "Asset Optimization",
    description:
      "Strategic management focused on increasing operational efficiency and sustainable financial returns.",
  },
];

export default function CompanyHighlights() {
  return (
    <section
      style={{
        padding: "110px 40px",
        background: "#F8F6F1",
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
            letterSpacing: "3px",
            textTransform: "uppercase",
          }}
        >
          Why Audi's Clan
        </span>

        <h2
          style={{
            fontSize: "50px",
            color: "#111827",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          Creating Sustainable Asset Value
        </h2>

        <p
          style={{
            maxWidth: "820px",
            color: "#555",
            fontSize: "20px",
            lineHeight: "1.8",
            marginBottom: "60px",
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
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: "30px",
          }}
        >
          {highlights.map((item) => (
            <div
              key={item.title}
              style={{
                background: "#ffffff",
                padding: "35px",
                borderRadius: "18px",
                borderTop: "5px solid #D4AF37",
                boxShadow: "0 15px 30px rgba(0,0,0,.08)",
              }}
            >
              <h3
                style={{
                  color: "#111827",
                  fontSize: "28px",
                  marginBottom: "18px",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  color: "#666",
                  lineHeight: "1.8",
                  fontSize: "17px",
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
