export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "#0A0A0A",
        color: "#F5F5DC",
        padding: "70px 40px 30px",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "40px",
        }}
      >
        <div>
          <h2
            style={{
              color: "#D4AF37",
              marginBottom: "18px",
            }}
          >
            Audi's Clan
          </h2>

          <p
            style={{
              lineHeight: "1.9",
              color: "#D1D5DB",
            }}
          >
            Turning Sites into Solutions.
          </p>

          <p
            style={{
              lineHeight: "1.9",
              color: "#D1D5DB",
              marginTop: "20px",
            }}
          >
            Investment-driven property asset management specializing
            in hospitality, commercial property, and sustainable
            asset value creation.
          </p>
        </div>

        <div>
          <h3
            style={{
              color: "#D4AF37",
            }}
          >
            Contact
          </h3>

          <p>audisclanjogja@gmail.com</p>

          <p>+62 823-2271-6195</p>

          <p>
            Jl. Tasura No.9,
            <br />
            Maguwoharjo,
            <br />
            Sleman,
            <br />
            DI Yogyakarta
          </p>
        </div>

        <div>
          <h3
            style={{
              color: "#D4AF37",
            }}
          >
            Follow Us
          </h3>

          <p>
            <a
              href="https://www.instagram.com/audisclanjogja?igsh=MWd2OHQxaDJhaWRuNg=="
              target="_blank"
              rel="noreferrer"
              style={{
                color: "#F5F5DC",
                textDecoration: "none",
              }}
            >
              Instagram
            </a>
          </p>

          <p>
            <a
              href="https://www.linkedin.com/company/audi%E2%80%99s-clan-jogja/"
              target="_blank"
              rel="noreferrer"
              style={{
                color: "#F5F5DC",
                textDecoration: "none",
              }}
            >
              LinkedIn
            </a>
          </p>

          <p>
            <a
              href="https://maps.app.goo.gl/F4suebiTHf5wVZRa9?g_st=iw"
              target="_blank"
              rel="noreferrer"
              style={{
                color: "#F5F5DC",
                textDecoration: "none",
              }}
            >
              Google Maps
            </a>
          </p>
        </div>
      </div>

      <hr
        style={{
          margin: "50px 0 25px",
          borderColor: "#333",
        }}
      />

      <p
        style={{
          textAlign: "center",
          color: "#9CA3AF",
        }}
      >
        © {year} Audi's Clan. All Rights Reserved.
      </p>
    </footer>
  );
}
