import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? "#D4AF37" : "#F5F5DC",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "16px",
  });

  return (
    <header
      style={{
        background: "#0A0A0A",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        borderBottom: "1px solid rgba(212,175,55,.15)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "18px 40px",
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
                margin: 0,
                color: "#D4AF37",
                fontFamily: "Georgia",
              }}
            >
              Audi's Clan
            </h2>

            <small
              style={{
                color: "#F5F5DC",
                letterSpacing: "2px",
              }}
            >
              Turning Sites into Solutions.
            </small>
          </div>
        </Link>

        <nav
          style={{
            display: "flex",
            gap: "28px",
            flexWrap: "wrap",
          }}
        >
          <NavLink to="/" style={navLinkStyle}>
            Home
          </NavLink>

          <NavLink to="/about" style={navLinkStyle}>
            About
          </NavLink>

          <NavLink to="/services" style={navLinkStyle}>
            Services
          </NavLink>

          <NavLink to="/portfolio" style={navLinkStyle}>
            Portfolio
          </NavLink>

          <NavLink to="/contact" style={navLinkStyle}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
