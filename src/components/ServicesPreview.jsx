import { Link } from "react-router-dom";

const services = [
  {
    title: "MANAGE",
    desc: "Institutional-grade property management with operational excellence, financial optimization, and premium hospitality standards.",
  },
  {
    title: "SELL",
    desc: "Data-driven divestment strategies and high-value asset liquidation to maximize investment returns.",
  },
  {
    title: "RENT",
    desc: "High-occupancy leasing frameworks and revenue-focused rental management for sustainable cash flow.",
  },
  {
    title: "REVITALIZE",
    desc: "Transforming distressed and underutilized properties into modern, profitable commercial and hospitality assets.",
  },
  {
    title: "CARE",
    desc: "Long-term asset preservation through preventive maintenance, facility management, and continuous quality control.",
  },
];

export default function ServicesPreview() {
  return (
    <section
      style={{
        padding: "110px 40px",
        background: "#111827",
        color: "#fff",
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
          Core Capabilities
        </span>

        <h2
          style={{
            fontSize: "50px",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          Five Core Execution Pillars
        </h2>

        <p
          style={{
            color: "#D1D5DB",
            fontSize: "20px",
            lineHeight: "1.8",
            maxWidth: "820px",
            marginBottom: "60px",
          }}
        >
          Audi's Clan delivers integrated asset management solutions
          across hospitality and real estate through five strategic
          execution pillars designed to maximize long-term asset value.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: "30px",
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                background: "#1F2937",
                padding: "35px",
                borderRadius: "18px",
                border: "1px solid rgba(212,175,55,.25)",
              }}
            >
              <h3
                style={{
                  color: "#D4AF37",
                  fontSize: "30px",
                  marginBottom: "18px",
                }}
              >
                {service.title}
              </h3>

              <p
                style={{
                  color: "#D1D5DB",
                  lineHeight: "1.8",
                }}
              >
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "60px",
          }}
        >
          <Link
            to="/services"
            style={{
              display: "inline-block",
              background: "#D4AF37",
              color: "#111827",
              textDecoration: "none",
              padding: "16px 34px",
              borderRadius: "10px",
              fontWeight: "700",
            }}
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
