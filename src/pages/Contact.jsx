export default function Contact() {
  return (
    <>
      <section
        style={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          backgroundImage:
            "linear-gradient(rgba(15,23,42,.82), rgba(15,23,42,.82)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#ffffff",
          padding: "100px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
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
            CONTACT AUDI'S CLAN
          </span>

          <h1
            style={{
              fontSize: "64px",
              marginTop: "20px",
              marginBottom: "30px",
              lineHeight: "1.1",
              maxWidth: "760px",
            }}
          >
            Let's Discuss Your Property
          </h1>

          <p
            style={{
              maxWidth: "720px",
              fontSize: "21px",
              lineHeight: "1.9",
              color: "#d6dbe6",
            }}
          >
            Whether you need hospitality management, investment advice,
            or property revitalization, our team is ready to help.
          </p>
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
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(340px,1fr))",
            gap: "50px",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "42px",
                marginBottom: "30px",
              }}
            >
              Contact Information
            </h2>

            <div style={{ marginBottom: "24px" }}>
              <h3>Email</h3>
              <p style={{ color: "#555" }}>
                info@audisclan.com
              </p>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <h3>Instagram</h3>
              <p style={{ color: "#555" }}>
                @theaudisclanjogja
              </p>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <h3>Location</h3>
              <p style={{ color: "#555" }}>
                Sleman, Yogyakarta
              </p>
            </div>
          </div>

          <div
            style={{
              background: "#f8fafc",
              padding: "36px",
              borderRadius: "18px",
            }}
          >
            <h2
              style={{
                marginBottom: "24px",
              }}
            >
              Send Message
            </h2>

            <input
              placeholder="Full Name"
              style={{
                width: "100%",
                padding: "16px",
                marginBottom: "18px",
                borderRadius: "10px",
                border: "1px solid #ddd",
              }}
            />

            <input
              placeholder="Email Address"
              style={{
                width: "100%",
                padding: "16px",
                marginBottom: "18px",
                borderRadius: "10px",
                border: "1px solid #ddd",
              }}
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                resize: "vertical",
              }}
            />
                        <button
              style={{
                width: "100%",
                marginTop: "24px",
                padding: "16px",
                background: "#d4af37",
                color: "#111827",
                border: "none",
                borderRadius: "10px",
                fontWeight: "700",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Send Message
            </button>
          </div>
        </div>
      </section>

      <section
        style={{
          background: "#0f172a",
          color: "#ffffff",
          padding: "100px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            START YOUR JOURNEY
          </span>

          <h2
            style={{
              fontSize: "48px",
              marginTop: "20px",
              marginBottom: "24px",
            }}
          >
            Let's Create Valuable Property Investments Together
          </h2>

          <p
            style={{
              color: "#cbd5e1",
              maxWidth: "720px",
              margin: "0 auto",
              lineHeight: "1.9",
              fontSize: "20px",
            }}
          >
            Audi's Clan is committed to helping property owners and
            investors maximize asset value through professional hospitality,
            management, and long-term investment strategies.
          </p>

          <div
            style={{
              marginTop: "50px",
            }}
          >
            <a
              href="https://www.instagram.com/theaudisclanjogja/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                background: "#d4af37",
                color: "#111827",
                textDecoration: "none",
                padding: "16px 34px",
                borderRadius: "10px",
                fontWeight: "700",
              }}
            >
              Visit Our Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
