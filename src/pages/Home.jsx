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
            "linear-gradient(rgba(10,18,36,.78), rgba(10,18,36,.78)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#ffffff",
          padding: "80px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            width: "100%",
            margin: "0 auto",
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
              marginBottom: "28px",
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
              fontSize: "23px",
              color: "#d6dbe6",
              maxWidth: "720px",
              lineHeight: "1.8",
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
                padding: "16px 34px",
                borderRadius: "10px",
                textDecoration: "none",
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
                padding: "16px 34px",
                borderRadius: "10px",
                textDecoration: "none",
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
               
