import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.service.trim() ||
      !form.message.trim()
    ) {
      setStatus({
        type: "error",
        message: "Please complete all fields.",
      });
      return;
    }

    setLoading(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setForm({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (err) {
  console.error("EMAILJS ERROR");
  console.error(err);
  console.error("status:", err?.status);
  console.error("text:", err?.text);

  alert(JSON.stringify(err));

  setStatus({
    type: "error",
    message: err?.text || err?.message || "Failed to send message.",
  });
}
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "15px",
    marginBottom: "18px",
    borderRadius: "10px",
    border: "1px solid #374151",
    background: "#1F2937",
    color: "#FFFFFF",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  };

  const cardStyle = {
    background: "#FFFFFF",
    borderRadius: "20px",
    padding: "40px",
    boxShadow: "0 15px 40px rgba(0,0,0,.08)",
  };

  const titleStyle = {
    color: "#D4AF37",
    fontWeight: "700",
    marginTop: "25px",
    marginBottom: "8px",
  };

  return (
    <>
          <section
        style={{
          background: "#F8F6F1",
          padding: "100px 40px",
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
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            CONTACT AUDI'S CLAN
          </span>

          <h1
            style={{
              fontSize: "56px",
              color: "#111827",
              marginTop: "18px",
              marginBottom: "20px",
              lineHeight: "1.1",
            }}
          >
            Let's Build Value Together
          </h1>

          <p
            style={{
              color: "#6B7280",
              fontSize: "20px",
              lineHeight: "1.9",
              maxWidth: "760px",
              marginBottom: "60px",
            }}
          >
            Whether you are a property owner, investor, or hospitality
            partner, Audi's Clan is ready to help maximize the value of
            your hospitality assets.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(380px,1fr))",
              gap: "35px",
            }}
          >
            {/* LEFT CARD */}

            <div style={cardStyle}>
              <span
                style={{
                  color: "#D4AF37",
                  letterSpacing: "3px",
                  fontWeight: "700",
                }}
              >
                GET IN TOUCH
              </span>

              <h2
                style={{
                  marginTop: "18px",
                  marginBottom: "28px",
                  fontSize: "38px",
                  color: "#111827",
                }}
              >
                Contact Information
              </h2>

              <h3 style={titleStyle}>Email</h3>

              <p style={{ color: "#555" }}>
                audisclanjogja@gmail.com
              </p>

              <h3 style={titleStyle}>WhatsApp</h3>

              <p style={{ color: "#555" }}>
                +62 823-2271-6195
              </p>

              <h3 style={titleStyle}>Instagram</h3>

              <a
                href="https://www.instagram.com/audisclanjogja"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#111827",
                  textDecoration: "none",
                  fontWeight: "600",
                }}
              >
                @audisclanjogja
              </a>

              <h3 style={titleStyle}>LinkedIn</h3>

              <a
                href="https://www.linkedin.com/company/audi%E2%80%99s-clan-jogja/"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#111827",
                  textDecoration: "none",
                  fontWeight: "600",
                }}
              >
                Audi's Clan Jogja
              </a>

              <h3 style={titleStyle}>Office Address</h3>

              <p
                style={{
                  color: "#555",
                  lineHeight: "1.8",
                }}
              >
                Jl. Tasura No.9
                <br />
                Jenengan
                <br />
                Maguwoharjo
                <br />
                Depok
                <br />
                Sleman
                <br />
                DI Yogyakarta 55282
              </p>

              <a
                href="https://maps.app.goo.gl/F4suebiTHf5wVZRa9"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "30px",
                  background: "#D4AF37",
                  color: "#111827",
                  padding: "15px 28px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontWeight: "700",
                }}
              >
                Open Google Maps
              </a>
            </div>

            {/* RIGHT CARD */}

            <div style={cardStyle}>
              <span
                style={{
                  color: "#D4AF37",
                  letterSpacing: "3px",
                  fontWeight: "700",
                }}
              >
                SEND MESSAGE
              </span>

              <h2
                style={{
                  fontSize: "38px",
                  color: "#111827",
                  marginTop: "18px",
                  marginBottom: "15px",
                }}
              >
                Send Us a Message
              </h2>

              <p
                style={{
                  color: "#6B7280",
                  lineHeight: "1.8",
                  marginBottom: "35px",
                }}
              >
                Fill out the form below and our team will contact you as
                soon as possible.
              </p>

              <form onSubmit={handleSubmit}>
                                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  style={inputStyle}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  style={inputStyle}
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  style={inputStyle}
                />

                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  <option value="">Select Service</option>
                  <option value="Cabin Management">
                    Cabin Management
                  </option>
                  <option value="Homestay Management">
                    Homestay Management
                  </option>
                  <option value="Property Management">
                    Property Management
                  </option>
                  <option value="Investment Consultation">
                    Investment Consultation
                  </option>
                  <option value="Asset Revitalization">
                    Asset Revitalization
                  </option>
                  <option value="Business Partnership">
                    Business Partnership
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>

                <textarea
                  name="message"
                  rows={7}
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={handleChange}
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                    minHeight: "180px",
                  }}
                />

                {status.message && (
                  <div
                    style={{
                      marginBottom: "20px",
                      padding: "15px",
                      borderRadius: "10px",
                      color: "#FFFFFF",
                      textAlign: "center",
                      fontWeight: "700",
                      background:
                        status.type === "success"
                          ? "#166534"
                          : "#B91C1C",
                    }}
                  >
                    {status.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: "100%",
                    padding: "18px",
                    border: "none",
                    borderRadius: "10px",
                    background: "#D4AF37",
                    color: "#111827",
                    fontWeight: "700",
                    fontSize: "17px",
                    cursor: loading
                      ? "not-allowed"
                      : "pointer",
                  }}
                >
                  {loading
                    ? "Sending..."
                    : "Send Message"}
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>
            {/* FAQ */}

      <section
        style={{
          background: "#FFFFFF",
          padding: "90px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          <span
            style={{
              color: "#D4AF37",
              fontWeight: "700",
              letterSpacing: "3px",
            }}
          >
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2
            style={{
              fontSize: "46px",
              color: "#111827",
              marginTop: "18px",
              marginBottom: "45px",
            }}
          >
            Everything You Need To Know
          </h2>

          {[
            {
              q: "What services does Audi's Clan provide?",
              a: "We provide cabin management, homestay management, property management, hospitality investment, asset revitalization, and investment consulting.",
            },
            {
              q: "Can Audi's Clan manage existing properties?",
              a: "Yes. We manage existing hospitality properties while improving operational performance and long-term profitability.",
            },
            {
              q: "Do you work with investors?",
              a: "Yes. We welcome strategic investors and business partners for hospitality and property development projects.",
            },
            {
              q: "Where is your office located?",
              a: "Our office is located in Maguwoharjo, Depok, Sleman, Special Region of Yogyakarta.",
            },
          ].map((item) => (
            <div
              key={item.q}
              style={{
                background: "#F9FAFB",
                border: "1px solid #E5E7EB",
                borderRadius: "18px",
                padding: "28px",
                marginBottom: "22px",
              }}
            >
              <h3
                style={{
                  color: "#111827",
                  marginBottom: "10px",
                }}
              >
                {item.q}
              </h3>

              <p
                style={{
                  color: "#6B7280",
                  lineHeight: "1.8",
                }}
              >
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}

      <section
        style={{
          background: "#0F172A",
          color: "#FFFFFF",
          padding: "110px 40px",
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
              color: "#D4AF37",
              letterSpacing: "3px",
              fontWeight: "700",
            }}
          >
            START YOUR JOURNEY
          </span>

          <h2
            style={{
              fontSize: "52px",
              marginTop: "20px",
              marginBottom: "25px",
            }}
          >
            Let's Build Valuable Hospitality Investments Together
          </h2>

          <p
            style={{
              color: "#CBD5E1",
              lineHeight: "1.9",
              fontSize: "20px",
              maxWidth: "760px",
              margin: "0 auto",
            }}
          >
            Whether you own a cabin, villa, homestay, commercial property,
            or land, Audi's Clan is ready to help unlock its highest
            investment potential.
          </p>

          <a
            href="https://wa.me/6282322716195"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              marginTop: "45px",
              background: "#D4AF37",
              color: "#111827",
              padding: "18px 42px",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: "700",
              fontSize: "18px",
            }}
          >
            Contact via WhatsApp
          </a>
        </div>
      </section>
          </>
  );
}