export default function Contact() {
  return (
    <section
      style={{
        padding: "120px 60px",
        background: "#f8fafc",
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
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          Contact Us
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            maxWidth: "700px",
            margin: "0 auto 60px",
            lineHeight: "1.8",
          }}
        >
          We'd love to hear from you. Whether you're looking for hospitality
          management, property development, investment opportunities, or
          strategic partnerships, our team is ready to help.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
            gap: "40px",
          }}
        >
          {/* Contact Form */}
          <div
            style={{
              background: "#ffffff",
              padding: "40px",
              borderRadius: "18px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            }}
          >
            <h3
              style={{
                marginBottom: "24px",
              }}
            >
              Send a Message
            </h3>

            <input
              type="text"
              placeholder="Your Name"
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "18px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "16px",
                boxSizing: "border-box",
              }}
            />

            <input
              type="email"
              placeholder="Email Address"
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "18px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "16px",
                boxSizing: "border-box",
              }}
            />

            <input
              type="text"
              placeholder="Subject"
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "18px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "16px",
                boxSizing: "border-box",
              }}
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "24px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                fontSize: "16px",
                resize: "vertical",
                boxSizing: "border-box",
              }}
            />

            <button
              style={{
                width: "100%",
                padding: "16px",
                background: "#1e293b",
                color: "#ffffff",
                border: "none",
                borderRadius: "10px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Send Message
            </button>
          </div>

          {/* Contact Information */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <div
              style={{
                background: "#ffffff",
                padding: "30px",
                borderRadius: "18px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <h3>Office Information</h3>

              <p><strong>Company</strong><br />Audi's Clan</p>

              <p><strong>Email</strong><br />info@audisclan.com</p>

              <p><strong>Phone</strong><br />+62 xxx xxxx xxxx</p>

              <p><strong>Business Hours</strong><br />Monday - Friday<br />08:00 - 17:00</p>
            </div>

            <div
              style={{
                background: "#1e293b",
                color: "#ffffff",
                padding: "30px",
                borderRadius: "18px",
              }}
            >
              <h3>Office Location</h3>

              <p>
                Jalan Example No. 123<br />
                Indonesia
              </p>

              <div
                style={{
                  marginTop: "24px",
                  height: "220px",
                  background: "#334155",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                }}
              >
                Google Maps Placeholder
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
