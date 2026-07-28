import { Link } from "react-router-dom";

export default function AboutPreview() {
  return (
    <section
      style={{
        padding: "100px 40px",
        background: "#F8F6F1",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
        }}
      >
        <div>
          <img
            src="/images/office.jpg"
            alt="Audi's Clan Office"
            style={{
              width: "100%",
              borderRadius: "18px",
              objectFit: "cover",
              boxShadow: "0 20px 40px rgba(0,0,0,.15)",
            }}
          />
        </div>

        <div>
          <span
            style={{
              color: "#D4AF37",
              letterSpacing: "3px",
              fontWeight: "700",
              textTransform: "uppercase",
            }}
          >
            About Audi's Clan
          </span>

          <h2
            style={{
              fontSize: "48px",
              color: "#111827",
              marginTop: "18px",
              marginBottom: "24px",
              lineHeight: "1.2",
            }}
          >
            Investment-Driven Property Asset Management
          </h2>

          <p
            style={{
              color: "#555",
              fontSize: "18px",
              lineHeight: "1.9",
              marginBottom: "20px",
            }}
          >
            Audi's Clan is a premier, investment-driven property asset
            management firm specializing in high-yield turnaround
            strategies for the hospitality and real estate sectors.
          </p>

          <p
            style={{
              color: "#555",
              fontSize: "18px",
              lineHeight: "1.9",
              marginBottom: "20px",
            }}
          >
            Operating with the precision and strategic foresight of a
            specialized hedge fund, we deploy private capital and
            operational expertise to maximize the financial,
            commercial, and public value of diverse property
            portfolios.
          </p>

          <p
            style={{
              color: "#555",
              fontSize: "18px",
              lineHeight: "1.9",
              marginBottom: "35px",
            }}
          >
            We bridge the gap between underutilized real estate and
            institutional-grade profitability through strategic asset
            optimization, monetization, and sustainable value creation.
          </p>

          <Link
            to="/about"
            style={{
              display: "inline-block",
              background: "#D4AF37",
              color: "#111827",
              textDecoration: "none",
              padding: "16px 32px",
              borderRadius: "10px",
              fontWeight: "700",
            }}
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
