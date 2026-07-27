export default function Home() {
  return (
    <>
      <section
        style={{
          background:
            "linear-gradient(135deg,#0f172a 0%,#1e293b 100%)",
          color: "#fff",
          padding: "120px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <span
            style={{
              color: "#fbbf24",
              fontWeight: "700",
              letterSpacing: "2px",
            }}
          >
            THE AUDI'S CLAN JOGJA
          </span>

          <h1
            style={{
              fontSize: "64px",
              marginTop: "20px",
              lineHeight: "1.1",
              maxWidth: "800px",
            }}
          >
            Property & Hospitality
          </h1>

          <p
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "780px",
              marginTop: "30px",
              lineHeight: "1.7",
            }}
          >
            We Manage, Sell, Rent,
            Revitalize and Care.
            Turning unproductive sites
            into high-yield property assets.
          </p>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "50px",
              flexWrap: "wrap",
            }}
          >
            <a
              href="/portfolio"
              style={{
                background: "#fbbf24",
                color: "#111827",
                textDecoration: "none",
                padding: "16px 34px",
                borderRadius: "8px",
                fontWeight: "700",
              }}
            >
              Explore Portfolio
            </a>

            <a
              href="/contact"
              style={{
                border: "2px solid white",
                color: "white",
                textDecoration: "none",
                padding: "16px 34px",
                borderRadius: "8px",
                fontWeight: "700",
              }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <section
        style={{
          padding: "100px 40px",
          background: "#fff",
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
              fontSize: "42px",
              marginBottom: "25px",
            }}
          >
            About Audi's Clan
          </h2>

          <p
            style={{
              fontSize: "21px",
              lineHeight: "1.9",
              color: "#555",
            }}
          >
            Audi's Clan is a premier investment-driven
            property asset management company
            specializing in hospitality and real estate
            transformation across Indonesia.
          </p>
        </div>
      </section>
    </>
  );
}
