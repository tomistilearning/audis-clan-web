import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        background: "#ffffff",
        borderBottom: "1px solid #ddd"
      }}
    >
      <strong>Audi's Clan</strong>

      <div
        style={{
          display: "flex",
          gap: "20px"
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
