export default function Contact() {
  return (
    <section
      style={{
        padding: "100px 40px",
        background: "#F8F6F1",
        minHeight: "100vh",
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
            color: "#D4AF37",
            fontWeight: "700",
            letterSpacing: "3px",
            textTransform: "uppercase",
          }}
        >
          Contact Audi's Clan
        </span>

        <h1
          style={{
            fontSize: "54px",
            color: "#111827",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          Let's Build Value Together
        </h1>

        <p
          style={{
            maxWidth: "760px",
            color: "#555",
            lineHeight: "1.9",
            fontSize: "20px",
            marginBottom: "60px",
          }}
        >
          Whether you are a property owner, investor, or hospitality
          partner, our team is ready to discuss opportunities and help
          maximize the value of your property assets.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
            gap: "30px",
          }}
        >
          <div
            style={{
              background: "#ffffff",
              padding: "35px",
              borderRadius: "18px",
              boxShadow: "0 12px 30px rgba(0,0,0,.08)",
            }}
          >
            <h3 style={{ color: "#D4AF37" }}>Email</h3>

            <p>audisclanjogja@gmail.com</p>

            <h3 style={{ color: "#D4AF37", marginTop: "30px" }}>
              WhatsApp
            </h3>

            <p>+62 823-2271-6195</p>

            <h3 style={{ color: "#D4AF37", marginTop: "30px" }}>
              Instagram
            </h3>

            <a
              href="https://www.instagram.com/audisclanjogja?igsh=MWd2OHQxaDJhaWRuNg=="
              target="_blank"
              rel="noreferrer"
            >
              @audisclanjogja
            </a>

            <h3 style={{ color: "#D4AF37", marginTop: "30px" }}>
              LinkedIn
            </h3>

            <a
              href="https://www.linkedin.com/company/audi%E2%80%99s-clan-jogja/"
              target="_blank"
              rel="noreferrer"
            >
              Audi's Clan Jogja
            </a>

            <h3 style={{ color: "#D4AF37", marginTop: "30px" }}>
              Address
            </h3>

            <p>
              Jl. Tasura No.9,
              <br />
              Jenengan,
              <br />
              Maguwoharjo,
              <br />
              Depok,
              <br />
              Sleman,
              <br />
              DI Yogyakarta 55282
            </p>

            <div
              style={{
                marginTop: "30px",
              }}
            >
              <a
                href="https://maps.app.goo.gl/F4suebiTHf5wVZRa9?g_st=iw"
                target="_blank"
                rel="noreferrer"
                style={{
                  background: "#D4AF37",
                  color: "#111827",
                  padding: "14px 24px",
                  textDecoration: "none",
                  borderRadius: "10px",
                  fontWeight: "700",
                }}
              >
                Open Google Maps
              </a>
            </div>
          </div>

          <div
            style={{
              background: "#111827",
              color: "#ffffff",
              borderRadius: "18px",
              padding: "35px",
            }}
          >
            <h2>Turning Sites into Solutions.</h2>

            <p
              style={{
                color: "#D1D5DB",
                lineHeight: "1.9",
              }}
            >
              Audi's Clan is an investment-driven property asset
              management company specializing in hospitality,
              commercial property, and long-term value creation.
            </p>

            <div
              style={{
                marginTop: "40px",
              }}
            >
              <a
                href="https://wa.me/6282322716195"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-block",
                  background: "#D4AF37",
                  color: "#111827",
                  padding: "16px 34px",
                  textDecoration: "none",
                  borderRadius: "10px",
                  fontWeight: "700",
                }}
              >
                Chat via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
