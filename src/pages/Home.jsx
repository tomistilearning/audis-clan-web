export default function Home() {
  return (
    <>
      <section
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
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
              color: "#d4af37",
              fontWeight: "700",
              letterSpacing: "2px",
              fontSize: "14px",
            }}
          >
            THE AUDI'S CLAN JOGJA
          </span>

          <h1
            style={{
              fontSize: "64px",
              marginTop: "20px",
              marginBottom: "30px",
              lineHeight: "1.1",
              maxWidth: "850px",
            }}
          >
            Property &
            <span style={{ color: "#d4af37" }}> Hospitality </span>
            Investment
          </h1>

          <p
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "760px",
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
              gap: "20px",
              marginTop: "50px",
              flexWrap: "wrap",
            }}
          >
            <a
              href="/portfolio"
              style={{
                background: "#d4af37",
                color: "#111827",
                padding: "16px 34px",
                borderRadius: "8px",
                fontWeight: "700",
                textDecoration: "none",
              }}
            >
              Explore Portfolio
            </a>

            <a
              href="/contact"
              style={{
                border: "2px solid white",
                color: "white",
                padding: "16px 34px",
                borderRadius: "8px",
                fontWeight: "700",
                textDecoration: "none",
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
              fontSize: "42px",
              marginBottom: "25px",
              color: "#111827",
            }}
          >
            About Audi's Clan
          </h2>

          <p
            style={{
              fontSize: "21px",
              lineHeight: "1.9",
              color: "#555",
              maxWidth: "900px",
            }}
          >
            Audi's Clan is a premier investment-driven property asset
            management company specializing in hospitality, real estate,
            and long-term investment opportunities. We transform
            underutilized properties into sustainable, high-performing
            assets through strategic management, operational excellence,
            and innovative development.
          </p>
        </div>
      </section>
    </>
  );
}
