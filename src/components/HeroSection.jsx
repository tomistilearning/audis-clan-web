import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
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
            letterSpacing: "3px",
            fontWeight: "700",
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
            maxWidth: "720px",
            color: "#d6dbe6",
            lineHeight: "1.9",
            fontSize: "22px",
          }}
        >
          We Manage, Sell, Rent, Revitalize and Care.
          Transforming underutilized properties into premium
          hospitality and investment assets.
        </p>

        <div
          style={{
            display: "flex",
            gap: "20px",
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
      </div>
    </section>
  );
}
