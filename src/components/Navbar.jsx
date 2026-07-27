import { Link } from "react-router-dom";

export default function Navbar() {
  const navStyle = {
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "16px",
    transition: "0.3s",
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "#1e293b",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "#ffffff",
          }}
        >
          <div
            style={{
              fontSize: "28px",
              fontWeight: "700",
            }}
          >
            Audi's Clan
          </div>

          <div
            style={{
              fontSize: "13px",
              color: "#cbd5e1",
            }}
          >
            Hospitality • Property • Investment
          </div>
        </Link>

        <nav
          style={{
            display: "flex",
            gap: "28px",
            flexWrap: "wrap",
          }}
        >
          <Link style={navStyle} to="/">
            Home
          </Link>

          <Link style={navStyle} to="/about">
            About
          </Link>

          <Link style={navStyle} to="/services">
            Services
          </Link>

          <Link style={navStyle} to="/portfolio">
            Portfolio
          </Link>

          <Link style={navStyle} to="/contact">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
