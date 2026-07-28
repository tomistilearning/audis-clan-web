import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const navStyle = ({ isActive }) => ({
    color: isActive ? "#d4af37" : "#ffffff",
    textDecoration: "none",
    fontWeight: "600",
    transition: "0.3s",
  });

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "#0f172a",
        borderBottom: "1px solid rgba(255,255,255,.08)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "18px 24px",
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
          }}
        >
          <div>
            <h2
              style={{
                color: "#d4af37",
                margin: 0,
                fontSize: "28px",
              }}
            >
              Audi's Clan
            </h2>

            <small
              style={{
                color: "#cbd5e1",
                letterSpacing: "2px",
              }}
            >
              PROPERTY • HOSPITALITY
            </small>
          </div>
        </Link>

        <nav
          style={{
            display: "flex",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          <NavLink to="/" style={navStyle}>
            Home
          </NavLink>

          <NavLink to="/about" style={navStyle}>
            About
          </NavLink>

          <NavLink to="/services" style={navStyle}>
            Services
          </NavLink>

          <NavLink to="/portfolio" style={navStyle}>
            Portfolio
          </NavLink>

          <NavLink to="/contact" style={navStyle}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
