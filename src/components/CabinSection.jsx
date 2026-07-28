import { Link } from "react-router-dom";

export default function CabinSection() {
  return (
    <section
      style={{
        background: "#ffffff",
        padding: "100px 40px",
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
        <div
          style={{
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,.15)",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
            alt="Audi's Cabin"
            style={{
              width: "100%",
              height: "500px",
              objectFit: "cover",
            }}
          />
        </div>

        <div>
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            FEATURED PROPERTY
          </span>

          <h2
            style={{
              fontSize: "46px",
              marginTop: "20px",
              marginBottom: "24px",
              color: "#111827",
            }}
          >
            Audi's Cabin
          </h2>

          <p
            style={{
              color: "#64748b",
              lineHeight: "1.9",
              fontSize: "20px",
              marginBottom: "32px",
            }}
          >
            A premium nature-inspired cabin managed by Audi's Clan,
            designed to provide comfort, tranquility, and memorable
            hospitality experiences for every guest.
          </p>

          <div
            style={{
              display: "flex",
              gap: "18px",
              flexWrap: "wrap",
            }}
          >
            <a
              href="https://www.instagram.com/p/Da5Ci9gmXTn/?igsh=MWljZ3hiOGdrdjZlag=="
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#d4af37",
                color: "#111827",
                textDecoration: "none",
                padding: "16px 32px",
                borderRadius: "10px",
                fontWeight: "700",
              }}
            >
              View on Instagram
            </a>

            <Link
              to="/portfolio"
              style={{
                border: "2px solid #d4af37",
                color: "#d4af37",
                textDecoration: "none",
                padding: "16px 32px",
                borderRadius: "10px",
                fontWeight: "700",
              }}
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
