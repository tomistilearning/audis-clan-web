import { Link } from "react-router-dom";

export default function Services() {
  const services = [
    {
      title: "Manage",
      description:
        "Professional operational management for hotels, villas, cabins, homestays and hospitality properties.",
    },
    {
      title: "Sell",
      description:
        "Strategic property sales supported by marketing, branding and investment positioning.",
    },
    {
      title: "Rent",
      description:
        "Maximizing occupancy through short-term and long-term rental strategies.",
    },
    {
      title: "Revitalize",
      description:
        "Transforming underperforming assets into premium hospitality destinations.",
    },
    {
      title: "Care",
      description:
        "Continuous maintenance, asset care and quality control to preserve long-term value.",
    },
  ];

  return (
    <>
      <section
        style={{
          minHeight: "75vh",
          display: "flex",
          alignItems: "center",
          backgroundImage:
            "linear-gradient(rgba(15,23,42,.82), rgba(15,23,42,.82)), url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#ffffff",
          padding: "100px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            width: "100%",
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

          <h1
            style={{
              fontSize: "64px",
              marginTop: "20px",
              marginBottom: "30px",
              maxWidth: "760px",
              lineHeight: "1.1",
            }}
          >
            Complete Property &
            Hospitality Solutions
          </h1>

          <p
            style={{
              maxWidth: "720px",
              fontSize: "21px",
              lineHeight: "1.9",
              color: "#d6dbe6",
            }}
          >
            Audi's Clan helps property owners maximize asset value through
            integrated hospitality management, investment strategies and
            operational excellence.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "100px 40px",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              fontSize: "42px",
              marginBottom: "18px",
            }}
          >
            What We Do
          </h2>

          <p
            style={{
              textAlign: "center",
              maxWidth: "760px",
              margin: "0 auto 60px",
              color: "#64748b",
              lineHeight: "1.8",
            }}
          >
            Our integrated services are designed to help investors and
            property owners unlock the full potential of their assets.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "30px",
            }}
          >
            {services.map((service) => (
              <div
                key={service.title}
                style={{
                  background: "#ffffff",
                  borderRadius: "18px",
                  padding: "36px",
                  boxShadow:
                    "0 12px 35px rgba(0,0,0,.08)",
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: "#d4af37",
                    color: "#111827",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "24px",
                    fontWeight: "700",
                    marginBottom: "24px",
                  }}
                >
                  ✓
                </div>

                <h3
                  style={{
                    marginBottom: "18px",
                    fontSize: "28px",
                  }}
                >
                  {service.title}
                </h3>

                <p
                  style={{
                    color: "#555",
                    lineHeight: "1.8",
                  }}
                >
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
            <section
        style={{
          background: "#0f172a",
          color: "#ffffff",
          padding: "100px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            LET'S BUILD TOGETHER
          </span>

          <h2
            style={{
              fontSize: "48px",
              marginTop: "20px",
              marginBottom: "24px",
            }}
          >
            Ready to Grow Your Property Investment?
          </h2>

          <p
            style={{
              maxWidth: "760px",
              margin: "0 auto",
              color: "#cbd5e1",
              lineHeight: "1.9",
              fontSize: "20px",
            }}
          >
            Whether you own a villa, homestay, cabin, hotel, or investment
            property, Audi's Clan is ready to help you maximize its value
            through professional management and strategic development.
          </p>

          <div
            style={{
              marginTop: "50px",
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/contact"
              style={{
                background: "#d4af37",
                color: "#111827",
                textDecoration: "none",
                padding: "16px 34px",
                borderRadius: "10px",
                fontWeight: "700",
              }}
            >
              Contact Our Team
            </Link>

            <Link
              to="/portfolio"
              style={{
                border: "2px solid #d4af37",
                color: "#d4af37",
                textDecoration: "none",
                padding: "16px 34px",
                borderRadius: "10px",
                fontWeight: "700",
              }}
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
