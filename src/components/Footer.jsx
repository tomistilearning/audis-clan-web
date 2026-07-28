import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0b1120",
        color: "#ffffff",
        padding: "80px 40px 30px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(260px,1fr))",
          gap: "50px",
        }}
      >
        <div>
          <h2
            style={{
              color: "#d4af37",
              marginBottom: "18px",
            }}
          >
            Audi's Clan
          </h2>

          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "1.9",
            }}
          >
            Property & Hospitality Asset Management.
            We Manage, Sell, Rent, Revitalize and Care
            to create sustainable long-term property value.
          </p>
        </div>

        <div>
          <h3
            style={{
              marginBottom: "18px",
            }}
          >
            Quick Links
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3
            style={{
              marginBottom: "18px",
            }}
          >
            Our Services
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span>Manage</span>
            <span>Sell</span>
            <span>Rent</span>
            <span>Revitalize</span>
            <span>Care</span>
          </div>
        </div>
                <div>
          <h3
            style={{
              marginBottom: "18px",
            }}
          >
            Contact
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              color: "#cbd5e1",
              lineHeight: "1.8",
            }}
          >
            <span>Sleman, Yogyakarta</span>
            <span>info@audisclan.com</span>

            <a
              href="https://www.instagram.com/theaudisclanjogja/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#d4af37",
              }}
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,.1)",
          marginTop: "60px",
          paddingTop: "25px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <p
          style={{
            color: "#94a3b8",
            margin: 0,
          }}
        >
          © {new Date().getFullYear()} Audi's Clan. All Rights Reserved.
        </p>

        <p
          style={{
            color: "#94a3b8",
            margin: 0,
          }}
        >
          Property • Hospitality • Investment
        </p>
      </div>
    </footer>
  );
}
