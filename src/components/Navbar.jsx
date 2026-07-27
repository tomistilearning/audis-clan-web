import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "24px 60px",
        background: "rgba(15,23,42,0.92)",
        position: "sticky",
        top: 0,
        borderBottom: "1px solid #e5e5e5",
        zIndex: 999
      }}
    >
      <strong style={{ color: "#ffffff" }}>
  Audi's Clan
</strong>

      <div
        style={{
          display: "flex",
          gap: "32px",
          fontWeight: "600"
        }}
      >
        <Link
  to="/"
  style={{
    color: "#ffffff",
    textDecoration: "none",
  }}
>
  Home
</Link>
<Link
  to="/about"
  style={{
    color: "#ffffff",
    textDecoration: "none",
  }}
>
  About
</Link>
<Link
  to="/services"
  style={{
    color: "#ffffff",
    textDecoration: "none",
  }}
>
  Services
</Link>
<Link
  to="/portfolio"
  style={{
    color: "#ffffff",
    textDecoration: "none",
  }}
>
  Portfolio
</Link>
<Link
  to="/contact"
  style={{
    color: "#ffffff",
    textDecoration: "none",
  }}
>
  Contact
</Link>
</div>
</nav>
  );
}
