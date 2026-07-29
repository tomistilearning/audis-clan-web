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
          data-aos="zoom-in-up"
      style={{
        padding: "120px 40px",
        background: "linear-gradient(180deg,#121212 0%,#0A0A0A 100%)",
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
            letterSpacing: "4px",
            textTransform: "uppercase",
            fontSize: "15px",
          }}
        >
          Core Capabilities
        </span>

        <h2
          style={{
            fontSize: "clamp(38px,5vw,56px)",
            marginTop: "20px",
            marginBottom: "24px",
            color: "#F5F5DC",
            lineHeight: "1.15",
            fontFamily: "Georgia",
          }}
        >
          Five Core Execution Pillars
        </h2>

        <p
          style={{
            color: "#D1D5DB",
            fontSize: "clamp(17px,2vw,20px)",
            lineHeight: "1.9",
            maxWidth: "820px",
            marginBottom: "70px",
          }}
        >
          Audi's Clan delivers integrated asset management solutions
          across hospitality and real estate through five strategic
          execution pillars designed to maximize long-term asset value.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "32px",
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                background: "#1A1A1A",
                padding: "38px",
                borderRadius: "22px",
                border: "1px solid rgba(212,175,55,.25)",
                boxShadow: "0 18px 40px rgba(0,0,0,.35)",
                transition: "all .35s ease",
              }}
            >
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "16px",
                  background: "rgba(212,175,55,.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                  fontSize: "24px",
                }}
              >
                ★
              </div>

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
                  lineHeight: "1.9",
                  fontSize: "16px",
                }}
              >
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "70px",
          }}
        >
          <Link
            to="/services"
            style={{
              display: "inline-block",
              background: "#D4AF37",
              color: "#111827",
              textDecoration: "none",
              padding: "18px 42px",
              borderRadius: "14px",
              fontWeight: "700",
              fontSize: "16px",
              letterSpacing: ".5px",
              boxShadow: "0 14px 35px rgba(212,175,55,.25)",
              transition: "all .35s ease",
            }}
          >
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}
