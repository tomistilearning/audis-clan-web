import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "24px 60px",
        background: "#ffffff",
        position: "sticky",
        top: 0,
        borderBottom: "1px solid #e5e5e5",
        zIndex: 999
      }}
    >
      <strong>Audi's Clan</strong>

      <div
        style={{
          display: "flex",
          gap: "32px",
          fontWeight: "600"
        }}
      >
        <Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to="/services">Services</Link>
<Link to="/portfolio">Portfolio</Link>
<Link to="/contact">Contact</Link>
</div>
</nav>
  );
}
