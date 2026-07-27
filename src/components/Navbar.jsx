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
        <span>Home</span>
        <span>About</span>
        <span>Services</span>
        <span>Portfolio</span>
        <span>Contact</span>
      </div>
    </nav>
  );
}
