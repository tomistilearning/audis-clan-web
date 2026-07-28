import { Link } from "react-router-dom";

export default function AboutPreview() {
  return (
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
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
          gap: "60px",
          alignItems: "center",
        }}
      >
        <div>
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            ABOUT AUDI'S CLAN
          </span>

          <h2
            style={{
              fontSize: "46px",
              marginTop: "20px",
              marginBottom: "24px",
              color: "#111827",
            }}
          >
            Building Sustainable Hospitality Investments
          </h2>

          <p
            style={{
              color: "#64748b",
              lineHeight: "1.9",
              fontSize: "20px",
              marginBottom: "32px",
            }}
          >
            Audi's Clan specializes in property management,
            hospitality operations, investment consulting,
            and asset revitalization. We transform properties
            into professionally managed, high-performing
            investments.
          </p>

          <Link
            to="/about"
            style={{
              display: "inline-block",
              background: "#d4af37",
              color: "#111827",
              padding: "16px 34px",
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
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,.15)",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
            alt="Audi's Clan"
            style={{
              width: "100%",
              height: "500px",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    </section>
  );
}
