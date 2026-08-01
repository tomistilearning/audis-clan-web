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
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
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
    console.error("EMAILJS ERROR:", err);

    setStatus({
      type: "error",
      message: "Failed to send message.",
    });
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

  return (<section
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
      Whether you are a property owner, investor, or hospitality partner,
      our team is ready to discuss opportunities and maximize the value of
      your property assets.
    </p>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
        gap: "30px",
      }}
    >
      {/* LEFT PANEL */}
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

        <div style={{ marginTop: "30px" }}>
          <a
            href="https://maps.app.goo.gl/F4suebiTHf5wVZRa9?g_st=iw"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              background: "#D4AF37",
              color: "#111827",
              padding: "14px 24px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            Open Google Maps
          </a>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div
        style={{
          background: "#111827",
          color: "#ffffff",
          borderRadius: "18px",
          padding: "35px",
        }}
      >
        <h2
  style={{
    marginBottom: "10px",
    fontSize: "32px",
  }}
>
  Send Us a Message
</h2>

<p
  style={{
    color: "#D1D5DB",
    marginBottom: "30px",
    lineHeight: "1.8",
  }}
>
  Fill out the form below and our team will contact you as soon as possible.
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
    <option value="Cabin Management">Cabin Management</option>
    <option value="Homestay Management">Homestay Management</option>
    <option value="Property Management">Property Management</option>
    <option value="Investment Consultation">Investment Consultation</option>
    <option value="Other">Other</option>
  </select>

  <textarea
    name="message"
    placeholder="Your Message"
    rows={6}
    value={form.message}
    onChange={handleChange}
    style={{
      ...inputStyle,
      resize: "vertical",
    }}
  />

  {status.message && (
    <div
      style={{
        marginBottom: "20px",
        padding: "14px",
        borderRadius: "10px",
        background:
          status.type === "success"
            ? "#14532d"
            : "#7f1d1d",
        color: "#fff",
        textAlign: "center",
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
      padding: "16px",
      border: "none",
      borderRadius: "10px",
      background: "#D4AF37",
      color: "#111827",
      fontWeight: "700",
      fontSize: "16px",
      cursor: loading ? "not-allowed" : "pointer",
    }}
  >
    {loading ? "Sending..." : "Send Message"}
  </button>

</form>
      </div>
    </div>
  </div>
</section>
  );
}