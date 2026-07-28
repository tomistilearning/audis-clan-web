import { Link } from "react-router-dom";

export default function ServicesPreview() {
  const services = [
    {
      title: "Manage",
      description: "Professional hospitality and property management.",
    },
    {
      title: "Sell",
      description: "Strategic property sales with maximum investment value.",
    },
    {
      title: "Rent",
      description: "Optimize occupancy and rental performance.",
    },
    {
      title: "Revitalize",
      description: "Transform underperforming properties into premium assets.",
    },
    {
      title: "Care",
      description: "Long-term maintenance and asset quality management.",
    },
  ];

  return (
    <section
      style={{
        background: "#f8fafc",
        padding: "100px 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "60px",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            OUR SERVICES
          </span>

          <h2
            style={{
              fontSize: "46px",
              marginTop: "20px",
              marginBottom: "24px",
              color: "#111827",
            }}
          >
            Complete Property & Hospitality Solutions
          </h2>

          <p
            style={{
              maxWidth: "760px",
              margin: "0 auto",
              color: "#64748b",
              lineHeight: "1.9",
              fontSize: "20px",
            }}
          >
            We provide end-to-end services for property owners and
            investors, helping every asset achieve its maximum potential.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: "28px",
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                background: "#ffffff",
                borderRadius: "18px",
                padding: "32px",
                boxShadow: "0 12px 30px rgba(0,0,0,.08)",
              }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: "#d4af37",
                  color: "#111827",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "700",
                  fontSize: "24px",
                  marginBottom: "20px",
                }}
              >
                {service.title.charAt(0)}
              </div>

              <h3
                style={{
                  marginBottom: "16px",
                  color: "#111827",
                }}
              >
                {service.title}
              </h3>

              <p
                style={{
                  color: "#64748b",
                  lineHeight: "1.8",
                  marginBottom: "24px",
                }}
              >
                {service.description}
              </p>

              <Link
                to="/services"
                style={{
                  color: "#d4af37",
                  fontWeight: "700",
                  textDecoration: "none",
                }}
              >
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
