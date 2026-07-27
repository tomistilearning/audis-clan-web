import { Link } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "#0f172a",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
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
            color: "#fff",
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
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                color: "#fff",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
