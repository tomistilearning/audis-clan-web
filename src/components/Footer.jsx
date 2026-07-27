export default function Footer() {
  return (
    <footer
      style={{
        background: "#0f172a",
        color: "#ffffff",
        padding: "70px 30px 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
          gap: "40px",
        }}
      >
        <div>
          <h2>Audi's Clan</h2>

          <p
            style={{
              marginTop: "18px",
              color: "#cbd5e1",
              lineHeight: "1.8",
            }}
          >
            Transforming Properties Into Valuable Assets through hospitality,
            property development, and long-term investment.
          </p>
        </div>

        <div>
          <h3>Navigation</h3>

          <p style={{ marginTop: "18px" }}>Home</p>
          <p>About</p>
          <p>Services</p>
          <p>Portfolio</p>
          <p>Contact</p>
        </div>

        <div>
          <h3>Contact</h3>

          <p style={{ marginTop: "18px" }}>
            Email: info@audisclan.com
          </p>

          <p>Phone: +62 xxx xxxx xxxx</p>

          <p>Indonesia</p>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,.1)",
          marginTop: "50px",
          paddingTop: "25px",
          textAlign: "center",
          color: "#94a3b8",
        }}
      >
        © 2026 Audi's Clan. All Rights Reserved.
      </div>
    </footer>
  );
}
