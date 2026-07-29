import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);

      if (!mobile) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
          padding: "18px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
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

        {isMobile ? (
          <>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none",
                border: "none",
                color: "#D4AF37",
                fontSize: "32px",
                cursor: "pointer",
              }}
            >
              ☰
            </button>

            {menuOpen && (
              <nav
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  right: 0,
                  background: "#111",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "25px 0",
                  gap: "20px",
                }}
              >
                <NavLink
                  to="/"
                  style={navLinkStyle}
                  onClick={() => setMenuOpen(false)}
                >
                  Home
                </NavLink>

                <NavLink
                  to="/about"
                  style={navLinkStyle}
                  onClick={() => setMenuOpen(false)}
                >
                  About
                </NavLink>

                <NavLink
                  to="/services"
                  style={navLinkStyle}
                  onClick={() => setMenuOpen(false)}
                >
                  Services
                </NavLink>

                <NavLink
                  to="/portfolio"
                  style={navLinkStyle}
                  onClick={() => setMenuOpen(false)}
                >
                  Portfolio
                </NavLink>

                <NavLink
                  to="/contact"
                  style={navLinkStyle}
                  onClick={() => setMenuOpen(false)}
                >
                  Contact
                </NavLink>
              </nav>
            )}
          </>
        ) : (
          <nav
            style={{
              display: "flex",
              gap: "28px",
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
        )}
      </div>
    </header>
  );
}