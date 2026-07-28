import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          backgroundImage:
            "linear-gradient(rgba(10,18,36,.75), rgba(10,18,36,.75)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#ffffff",
          padding: "80px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            width: "100%",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              fontWeight: "700",
              letterSpacing: "3px",
              fontSize: "14px",
            }}
          >
            THE AUDI'S CLAN JOGJA
          </span>

          <h1
            style={{
              fontSize: "72px",
              lineHeight: "1.1",
              marginTop: "20px",
              marginBottom: "30px",
              maxWidth: "820px",
            }}
          >
            Property &
            <span style={{ color: "#d4af37" }}>
              {" "}
              Hospitality{" "}
            </span>
            Investment
          </h1>

          <p
            style={{
              fontSize: "22px",
              color: "#d6dbe6",
              lineHeight: "1.8",
              maxWidth: "720px",
            }}
          >
            We Manage, Sell, Rent, Revitalize and Care.
            Transforming underutilized properties into
            premium hospitality and high-yield investment
            assets across Indonesia.
          </p>

          <div
            style={{
              display: "flex",
              gap: "18px",
              marginTop: "50px",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/portfolio"
              style={{
                background: "#d4af37",
                color: "#111827",
                textDecoration: "none",
                padding: "16px 34px",
                borderRadius: "10px",
                fontWeight: "700",
              }}
            >
              Explore Portfolio
            </Link>

            <Link
              to="/contact"
              style={{
                border: "2px solid #d4af37",
                color: "#d4af37",
                textDecoration: "none",
                padding: "16px 34px",
                borderRadius: "10px",
                fontWeight: "700",
              }}
            >
              Contact Us
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              gap: "60px",
              marginTop: "80px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h2
                style={{
                  color: "#d4af37",
                  fontSize: "42px",
                }}
              >
                10+
              </h2>

              <p>Managed Properties</p>
            </div>

            <div>
              <h2
                style={{
                  color: "#d4af37",
                  fontSize: "42px",
                }}
              >
                5
              </h2>

              <p>Core Services</p>
            </div>

            <div>
              <h2
                style={{
                  color: "#d4af37",
                  fontSize: "42px",
                }}
              >
                100%
              </h2>

              <p>Client Commitment</p>
            </div>
          </div>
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
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "50px",
              alignItems: "center",
            }}
          >
            <div>
              <span
                style={{
                  color: "#d4af37",
                  fontWeight: "700",
                  letterSpacing: "2px",
                }}
              >
                ABOUT US
              </span>

              <h2
                style={{
                  fontSize: "42px",
                  color: "#111827",
                  marginTop: "18px",
                  marginBottom: "24px",
                }}
              >
                Transforming Properties Into Valuable Assets
              </h2>

              <p
                style={{
                  fontSize: "20px",
                  lineHeight: "1.9",
                  color: "#555",
                  marginBottom: "30px",
                }}
              >
                Audi's Clan is a property and hospitality asset management
                company that focuses on managing, revitalizing, renting,
                selling, and developing investment-driven properties into
                sustainable, profitable assets.
              </p>

              <Link
                to="/about"
                style={{
                  display: "inline-block",
                  background: "#0f172a",
                  color: "#ffffff",
                  padding: "14px 30px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontWeight: "700",
                }}
              >
                Learn More
              </Link>
            </div>

            <div
              style={{
                height: "420px",
                borderRadius: "20px",
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                boxShadow: "0 20px 60px rgba(0,0,0,.18)",
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
               
