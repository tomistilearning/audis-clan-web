export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
          data-aos="fade-up"
      style={{
        background: "linear-gradient(180deg,#111827 0%,#050505 100%)",
        color: "#F5F5DC",
        marginTop: "120px",
      }}
    >
      {/* CTA Section */}

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "90px 40px",
          textAlign: "center",
          borderBottom: "1px solid rgba(212,175,55,.18)",
        }}
      >
        <span
          style={{
            color: "#D4AF37",
            letterSpacing: "4px",
            textTransform: "uppercase",
            fontWeight: "700",
            fontSize: "15px",
          }}
        >
          Ready To Grow?
        </span>

        <h2
          style={{
            fontSize: "clamp(40px,5vw,62px)",
            fontFamily: "Georgia",
            lineHeight: "1.15",
            margin: "20px auto 30px",
            maxWidth: "900px",
            color: "#F5F5DC",
          }}
        >
          Let's Build Long-Term Property Value Together
        </h2>

        <p
          style={{
            maxWidth: "760px",
            margin: "0 auto 45px",
            color: "#D1D5DB",
            lineHeight: "1.9",
            fontSize: "18px",
          }}
        >
          Partner with Audi's Clan to transform hospitality and real
          estate assets into sustainable investments through strategic
          management, operational excellence, and measurable growth.
        </p>

        <a
          href="mailto:audisclanjogja@gmail.com"
          style={{
            display: "inline-block",
            background: "#D4AF37",
            color: "#111827",
            textDecoration: "none",
            padding: "18px 44px",
            borderRadius: "14px",
            fontWeight: "700",
            fontSize: "16px",
            boxShadow: "0 14px 35px rgba(212,175,55,.25)",
          }}
        >
          Schedule a Consultation →
        </a>
      </div>

      {/* Footer */}

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "70px 40px 30px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: "50px",
        }}
      >
        <div>
          <h2
            style={{
              color: "#D4AF37",
              marginBottom: "20px",
              fontSize: "32px",
            }}
          >
            Audi's Clan
          </h2>

          <p
            style={{
              color: "#D1D5DB",
              lineHeight: "1.9",
            }}
          >
            Turning Sites into Solutions.
          </p>

          <p
            style={{
              color: "#9CA3AF",
              lineHeight: "1.9",
              marginTop: "18px",
            }}
          >
            Investment-driven property asset management specializing
            in hospitality, commercial properties, and sustainable
            asset value creation.
          </p>
        </div>

        <div>
          <h3
            style={{
              color: "#D4AF37",
              marginBottom: "18px",
            }}
          >
            Contact
          </h3>

          <p style={{ color: "#D1D5DB" }}>
            audisclanjogja@gmail.com
          </p>

          <p style={{ color: "#D1D5DB" }}>
            +62 823-2271-6195
          </p>

          <p
            style={{
              color: "#9CA3AF",
              lineHeight: "1.8",
            }}
          >
            Jl. Tasura No.9
            <br />
            Maguwoharjo
            <br />
            Sleman
            <br />
            DI Yogyakarta
          </p>
        </div>

        <div>
          <h3
            style={{
              color: "#D4AF37",
              marginBottom: "18px",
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

        <div>
          <h3
            style={{
              color: "#D4AF37",
              marginBottom: "18px",
            }}
          >
            Core Services
          </h3>

          <p style={{ color: "#D1D5DB" }}>Property Management</p>
          <p style={{ color: "#D1D5DB" }}>Hospitality Operations</p>
          <p style={{ color: "#D1D5DB" }}>Investment Advisory</p>
          <p style={{ color: "#D1D5DB" }}>Asset Revitalization</p>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,.08)",
          padding: "25px",
          textAlign: "center",
          color: "#9CA3AF",
          fontSize: "15px",
        }}
      >
        © {year} Audi's Clan. All Rights Reserved.
      </div>
    </footer>
  );
}
